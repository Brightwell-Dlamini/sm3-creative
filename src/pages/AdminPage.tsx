import { useEffect, useState, FormEvent } from 'react';
import { supabase, isSupabaseConfigured, uploadMedia } from '../lib/supabase';
import {
  getSiteSettings, getProjects, getMediaAssetList, getServices, getClients,
  updateSiteSettings, upsertMediaAsset, createProject, updateProject, deleteProject,
  createService, updateService, deleteService, createClient, updateClient, deleteClient,
} from '../lib/content';
import type { SiteSettings, Project, MediaAsset, Service, Client } from '../types/database';
import { FALLBACK_SETTINGS } from '../types/database';
import { Link } from 'react-router-dom';
import {
  Image, FolderKanban, Settings, Users, Briefcase,
  Plus, Trash2, Save, LogOut, Upload, Eye, ArrowLeft, Menu, X, Loader2,
} from 'lucide-react';

type Tab = 'settings' | 'media' | 'projects' | 'services' | 'clients';

const EMPTY_PROJECT: Partial<Project> = {
  title: '', tag: '', description: '', detailed_info: '', client: '',
  project_date: '', services: [], main_image_url: '', gallery_urls: [],
  is_published: true, sort_order: 0,
};

const EMPTY_SERVICE: Partial<Service> = {
  title: '', subtitle: '', description: '', cta: '', color: 'bg-brand-blue',
  icon_name: 'Share2', is_published: true, sort_order: 0,
};

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<Tab>('settings');
  const [message, setMessage] = useState('');
  const [messageIsError, setMessageIsError] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_SETTINGS);
  const [projects, setProjects] = useState<Project[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [newMediaKey, setNewMediaKey] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) { setLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => { if (session) loadAll(); }, [session]);

  async function loadAll() {
    setDataLoading(true);
    try {
      const [s, p, m, svc, c] = await Promise.all([
        getSiteSettings(), getProjects(true), getMediaAssetList(), getServices(true), getClients(true),
      ]);
      setSettings(s); setProjects(p); setMedia(m); setServices(svc); setClients(c);
    } catch (err: any) {
      flash(err?.message || 'Failed to load data', true);
    } finally {
      setDataLoading(false);
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  }

  async function handleLogout() {
    if (supabase) await supabase.auth.signOut();
  }

  function flash(msg: string, isError = false) {
    setMessage(msg); setMessageIsError(isError);
    setTimeout(() => setMessage(''), 4000);
  }

  async function handleFileUpload(file: File, onUrl: (url: string) => void, path?: string) {
    setUploading(true);
    try {
      const url = await uploadMedia(file, path);
      onUrl(url);
      flash('File uploaded');
    } catch (err: any) {
      flash(err.message || 'Upload failed', true);
    } finally {
      setUploading(false);
    }
  }

  function selectTab(t: Tab) {
    setTab(t); setSidebarOpen(false); setEditingProject(null); setEditingService(null);
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white p-8">
        <div className="max-w-lg text-center space-y-6">
          <h1 className="font-display text-3xl font-bold">Admin Unavailable</h1>
          <p className="text-zinc-400 text-left space-y-2 text-sm">
            <span className="block">1. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY</span>
            <span className="block">2. Run supabase/schema.sql then seed.sql</span>
            <span className="block">3. Create an Auth user in Supabase</span>
          </p>
          <Link to="/" className="inline-flex items-center gap-2 text-brand-blue hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to site
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">
        <Loader2 className="w-6 h-6 animate-spin text-brand-blue" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white p-6">
        <form onSubmit={handleLogin} className="w-full max-w-md space-y-6 bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold mb-2">SM3 Creative Admin</h1>
            <p className="text-zinc-500 text-sm">Sign in to manage site content</p>
          </div>
          {authError && <p className="text-red-400 text-sm text-center">{authError}</p>}
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}\n            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:border-brand-blue" required autoComplete="email" />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}\n            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:border-brand-blue" required autoComplete="current-password" />
          <button type="submit" className="w-full bg-brand-blue text-black font-bold py-4 rounded-xl">Sign In</button>
          <Link to="/" className="block text-center text-zinc-500 text-sm hover:text-white">← Back to site</Link>
        </form>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: typeof Settings }[] = [
    { id: 'settings', label: 'Contact & Settings', icon: Settings },
    { id: 'media', label: 'Media / Images', icon: Image },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'clients', label: 'Clients', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      {sidebarOpen && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 border-r border-zinc-800 p-6 flex flex-col bg-zinc-950 transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="mb-10 flex items-start justify-between">
          <div>
            <p className="font-display font-bold text-lg">SM3 Admin</p>
            <p className="text-xs text-zinc-500 mt-1 truncate max-w-[180px]">{session.user?.email}</p>
          </div>
          <button className="lg:hidden p-1 text-zinc-400" onClick={() => setSidebarOpen(false)} aria-label="Close menu"><X className="w-5 h-5" /></button>
        </div>
        <nav className="space-y-1 flex-1">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => selectTab(t.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${tab === t.id ? 'bg-brand-blue/10 text-brand-blue' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
              <t.icon className="w-4 h-4" />{t.label}
            </button>
          ))}
        </nav>
        <div className="space-y-2 pt-6 border-t border-zinc-800">
          <Link to="/" className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><Eye className="w-4 h-4" /> View Site</Link>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-zinc-500 hover:text-red-400"><LogOut className="w-4 h-4" /> Sign Out</button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden flex items-center gap-3 p-4 border-b border-zinc-800">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg bg-zinc-900" aria-label="Open menu"><Menu className="w-5 h-5" /></button>
          <p className="font-bold text-sm">SM3 Admin</p>
          {dataLoading && <Loader2 className="w-4 h-4 animate-spin text-zinc-500 ml-auto" />}
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {message && (
            <div className={`mb-6 px-4 py-3 rounded-xl text-sm border ${messageIsError ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-brand-green/10 border-brand-green/30 text-brand-green'}`}>{message}</div>
          )}
          {dataLoading && !message && (
            <div className="mb-4 flex items-center gap-2 text-sm text-zinc-500"><Loader2 className="w-4 h-4 animate-spin" /> Loading content…</div>
          )}

          {tab === 'settings' && (
            <div className="max-w-2xl space-y-8">
              <h2 className="font-display text-2xl font-bold">Contact & Site Settings</h2>
              <form onSubmit={async (e) => { e.preventDefault(); try { await updateSiteSettings(settings); flash('Settings saved'); await loadAll(); } catch (err: any) { flash(err.message || 'Save failed', true); } }} className="space-y-6">
                {([['company_name','Company Name'],['tagline','Tagline'],['phone_primary','Primary Phone'],['phone_secondary','Secondary Phone'],['email','Email'],['location','Location'],['whatsapp_number','WhatsApp Number (digits only)'],['instagram_url','Instagram URL'],['facebook_url','Facebook URL'],['linkedin_url','LinkedIn URL'],['philosophy_title','Philosophy Title']] as const).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">{label}</label>
                    <input className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 outline-none focus:border-brand-blue" value={(settings as any)[key] || ''} onChange={(e) => setSettings({ ...settings, [key]: e.target.value })} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Philosophy Body</label>
                  <textarea rows={5} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 outline-none focus:border-brand-blue" value={settings.philosophy_body || ''} onChange={(e) => setSettings({ ...settings, philosophy_body: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Logo URL</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl p-3 outline-none focus:border-brand-blue" value={settings.logo_url || ''} onChange={(e) => setSettings({ ...settings, logo_url: e.target.value })} />
                    <label className="px-4 py-3 bg-zinc-800 rounded-xl cursor-pointer hover:bg-zinc-700 flex items-center justify-center gap-2 text-sm shrink-0">
                      <Upload className="w-4 h-4" />{uploading ? 'Uploading…' : 'Upload'}
                      <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileUpload(f, (url) => setSettings({ ...settings, logo_url: url }), `logos/${Date.now()}-${f.name}`); e.target.value = ''; }} />
                    </label>
                  </div>
                  {settings.logo_url && <img src={settings.logo_url} alt="Logo preview" className="mt-3 h-12 object-contain bg-white rounded-lg p-2" />}
                </div>
                <button type="submit" disabled={uploading} className="flex items-center gap-2 px-6 py-3 bg-brand-blue text-black font-bold rounded-xl disabled:opacity-50"><Save className="w-4 h-4" /> Save Settings</button>
              </form>
            </div>
          )}

          {tab === 'media' && (
            <div className="space-y-8">
              <h2 className="font-display text-2xl font-bold">Media Assets</h2>
              <p className="text-zinc-500 text-sm">Keys map to images on the live site. Replace any image without touching code.</p>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
                <input placeholder="New key (e.g. hero, about)" className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm outline-none focus:border-brand-blue" value={newMediaKey} onChange={(e) => setNewMediaKey(e.target.value.replace(/\s+/g, '_').toLowerCase())} />
                <label className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shrink-0 ${newMediaKey ? 'bg-brand-blue text-black cursor-pointer' : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'}`}>
                  <Plus className="w-4 h-4" /> Add & Upload
                  <input type="file" accept="image/*" className="hidden" disabled={!newMediaKey || uploading} onChange={async (e) => {
                    const f = e.target.files?.[0]; if (!f || !newMediaKey) return;
                    try {
                      setUploading(true);
                      const url = await uploadMedia(f, `media/${newMediaKey}-${Date.now()}`);
                      await upsertMediaAsset({ key: newMediaKey, url, title: newMediaKey, sort_order: media.length + 1 });
                      setNewMediaKey(''); await loadAll(); flash(`Added media key "${newMediaKey}"`);
                    } catch (err: any) { flash(err.message || 'Failed', true); }
                    finally { setUploading(false); e.target.value = ''; }
                  }} />
                </label>
              </div>
              {media.length === 0 && !dataLoading && (
                <div className="text-center py-16 text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">
                  <p className="font-medium">No media assets yet</p>
                  <p className="text-sm mt-2">Run seed.sql or add a key above.</p>
                </div>
              )}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {media.map((asset) => (
                  <div key={asset.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                    <div className="aspect-video bg-zinc-800"><img src={asset.url} alt={asset.key} className="w-full h-full object-cover" /></div>
                    <div className="p-4 space-y-3">
                      <p className="font-mono text-xs text-brand-blue">{asset.key}</p>
                      <input className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-sm" value={asset.title || ''} placeholder="Title"
                        onChange={(e) => setMedia(media.map((m) => m.id === asset.id ? { ...m, title: e.target.value } : m))}
                        onBlur={async () => { const current = media.find((m) => m.id === asset.id); if (!current) return; try { await upsertMediaAsset({ key: current.key, url: current.url, title: current.title || current.key }); } catch (err: any) { flash(err.message, true); } }} />
                      <label className="flex items-center justify-center gap-2 w-full py-2 bg-zinc-800 rounded-xl text-sm cursor-pointer hover:bg-zinc-700">
                        <Upload className="w-4 h-4" /> Replace
                        <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={async (e) => {
                          const f = e.target.files?.[0]; if (!f) return;
                          try {
                            setUploading(true);
                            const url = await uploadMedia(f, `media/${asset.key}-${Date.now()}`);
                            await upsertMediaAsset({ key: asset.key, url, title: asset.title || asset.key });
                            await loadAll(); flash(`Updated ${asset.key}`);
                          } catch (err: any) { flash(err.message, true); }
                          finally { setUploading(false); e.target.value = ''; }
                        }} />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-bold">Projects</h2>
                <button onClick={() => setEditingProject({ ...EMPTY_PROJECT, sort_order: projects.length + 1 })} className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-black font-bold rounded-xl text-sm"><Plus className="w-4 h-4" /> New Project</button>
              </div>
              {editingProject && (
                <form onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    const { id, created_at, updated_at, ...rest } = editingProject as Project;
                    if (id) await updateProject(id, rest);
                    else await createProject(rest as any);
                    setEditingProject(null); await loadAll(); flash('Project saved');
                  } catch (err: any) { flash(err.message || 'Save failed', true); }
                }} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold">{editingProject.id ? 'Edit Project' : 'New Project'}</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input placeholder="Title *" required className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.title || ''} onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })} />
                    <input placeholder="Tag" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.tag || ''} onChange={(e) => setEditingProject({ ...editingProject, tag: e.target.value })} />
                    <input placeholder="Client" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.client || ''} onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })} />
                    <input placeholder="Date" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.project_date || ''} onChange={(e) => setEditingProject({ ...editingProject, project_date: e.target.value })} />
                  </div>
                  <textarea placeholder="Short description" rows={2} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.description || ''} onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })} />
                  <textarea placeholder="Detailed info" rows={4} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.detailed_info || ''} onChange={(e) => setEditingProject({ ...editingProject, detailed_info: e.target.value })} />
                  <input placeholder="Services (comma separated)" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={(editingProject.services || []).join(', ')} onChange={(e) => setEditingProject({ ...editingProject, services: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input placeholder="Main image URL" className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.main_image_url || ''} onChange={(e) => setEditingProject({ ...editingProject, main_image_url: e.target.value })} />
                    <label className="px-4 py-3 bg-zinc-800 rounded-xl cursor-pointer hover:bg-zinc-700 flex items-center justify-center gap-2 text-sm shrink-0">
                      <Upload className="w-4 h-4" /> Upload
                      <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileUpload(f, (url) => setEditingProject({ ...editingProject, main_image_url: url }), `projects/${Date.now()}-${f.name}`); e.target.value = ''; }} />
                    </label>
                  </div>
                  {editingProject.main_image_url && <img src={editingProject.main_image_url} alt="" className="h-24 rounded-xl object-cover" />}
                  <div className="flex flex-wrap items-center gap-4">
                    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editingProject.is_published ?? true} onChange={(e) => setEditingProject({ ...editingProject, is_published: e.target.checked })} /> Published</label>
                    <label className="flex items-center gap-2 text-sm">Sort <input type="number" className="w-20 bg-zinc-800 border border-zinc-700 rounded-xl p-2" value={editingProject.sort_order ?? 0} onChange={(e) => setEditingProject({ ...editingProject, sort_order: Number(e.target.value) })} /></label>
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="px-6 py-2 bg-brand-blue text-black font-bold rounded-xl">Save</button>
                    <button type="button" onClick={() => setEditingProject(null)} className="px-6 py-2 bg-zinc-800 rounded-xl">Cancel</button>
                  </div>
                </form>
              )}
              {projects.length === 0 && !dataLoading && <div className="text-center py-16 text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">No projects yet. Click New Project or run seed.sql.</div>}
              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                    {p.main_image_url ? <img src={p.main_image_url} alt="" className="w-16 h-16 object-cover rounded-xl shrink-0" /> : <div className="w-16 h-16 bg-zinc-800 rounded-xl shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold truncate">{p.title}</p>
                      <p className="text-xs text-zinc-500">{p.client} · {p.project_date} · {p.is_published ? 'Published' : 'Draft'}</p>
                    </div>
                    <button onClick={() => setEditingProject(p)} className="px-3 py-2 text-sm bg-zinc-800 rounded-lg hover:bg-zinc-700">Edit</button>
                    <button onClick={async () => { if (!confirm(`Delete "${p.title}"?`)) return; try { await deleteProject(p.id); await loadAll(); flash('Project deleted'); } catch (err: any) { flash(err.message, true); } }} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div><h2 className="font-display text-2xl font-bold">Services</h2><p className="text-zinc-500 text-sm mt-1">Service cards on the website.</p></div>
                <button onClick={() => setEditingService({ ...EMPTY_SERVICE, sort_order: services.length + 1 })} className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-black font-bold rounded-xl text-sm"><Plus className="w-4 h-4" /> New Service</button>
              </div>
              {editingService && (
                <form onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    const { id, created_at, updated_at, ...rest } = editingService as Service;
                    if (id) await updateService(id, rest);
                    else await createService(rest as any);
                    setEditingService(null); await loadAll(); flash('Service saved');
                  } catch (err: any) { flash(err.message || 'Save failed', true); }
                }} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold">{editingService.id ? 'Edit Service' : 'New Service'}</h3>
                  <input placeholder="Title *" required className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 font-bold" value={editingService.title || ''} onChange={(e) => setEditingService({ ...editingService, title: e.target.value })} />
                  <input placeholder="Subtitle" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingService.subtitle || ''} onChange={(e) => setEditingService({ ...editingService, subtitle: e.target.value })} />
                  <textarea placeholder="Description" rows={3} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingService.description || ''} onChange={(e) => setEditingService({ ...editingService, description: e.target.value })} />
                  <input placeholder="CTA text" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingService.cta || ''} onChange={(e) => setEditingService({ ...editingService, cta: e.target.value })} />
                  <div className="grid sm:grid-cols-3 gap-4">
                    <input placeholder="Color class" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm" value={editingService.color || ''} onChange={(e) => setEditingService({ ...editingService, color: e.target.value })} />
                    <input placeholder="Icon name" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm" value={editingService.icon_name || ''} onChange={(e) => setEditingService({ ...editingService, icon_name: e.target.value })} />
                    <input type="number" placeholder="Sort" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm" value={editingService.sort_order ?? 0} onChange={(e) => setEditingService({ ...editingService, sort_order: Number(e.target.value) })} />
                  </div>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editingService.is_published ?? true} onChange={(e) => setEditingService({ ...editingService, is_published: e.target.checked })} /> Published</label>
                  <div className="flex gap-3">
                    <button type="submit" className="px-6 py-2 bg-brand-blue text-black font-bold rounded-xl">Save</button>
                    <button type="button" onClick={() => setEditingService(null)} className="px-6 py-2 bg-zinc-800 rounded-xl">Cancel</button>
                  </div>
                </form>
              )}
              {services.length === 0 && !dataLoading && !editingService && <div className="text-center py-16 text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">No services yet. Click New Service or run seed.sql.</div>}
              {services.map((svc) => (
                <div key={svc.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div><p className="font-bold text-lg">{svc.title}</p><p className="text-sm text-zinc-500">{svc.subtitle}</p></div>
                    <span className={`text-xs px-2 py-1 rounded-full ${svc.is_published ? 'bg-brand-green/20 text-brand-green' : 'bg-zinc-700 text-zinc-400'}`}>{svc.is_published ? 'Published' : 'Draft'}</span>
                  </div>
                  <p className="text-sm text-zinc-400 line-clamp-2">{svc.description}</p>
                  <div className="flex gap-3">
                    <button onClick={() => setEditingService(svc)} className="px-4 py-2 bg-zinc-800 rounded-xl text-sm hover:bg-zinc-700">Edit</button>
                    <button onClick={async () => { if (!confirm(`Delete "${svc.title}"?`)) return; try { await deleteService(svc.id); await loadAll(); flash('Service deleted'); } catch (err: any) { flash(err.message, true); } }} className="px-4 py-2 text-red-400 text-sm">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'clients' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-bold">Clients</h2>
                <button onClick={async () => {
                  const name = window.prompt('Client name');
                  if (!name?.trim()) return;
                  try {
                    await createClient({ name: name.trim(), logo_url: null, sort_order: clients.length + 1, is_published: true });
                    await loadAll(); flash('Client added');
                  } catch (err: any) { flash(err.message, true); }
                }} className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-black font-bold rounded-xl text-sm"><Plus className="w-4 h-4" /> Add Client</button>
              </div>
              {clients.length === 0 && !dataLoading && <div className="text-center py-16 text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">No clients yet.</div>}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {clients.map((c) => (
                  <div key={c.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <input className="bg-transparent font-bold outline-none flex-1 min-w-0" value={c.name}
                        onChange={(e) => setClients(clients.map((x) => x.id === c.id ? { ...x, name: e.target.value } : x))}
                        onBlur={async () => { const current = clients.find((x) => x.id === c.id); if (!current) return; try { await updateClient(c.id, { name: current.name }); } catch (err: any) { flash(err.message, true); } }} />
                      <button onClick={async () => { if (!confirm(`Delete "${c.name}"?`)) return; try { await deleteClient(c.id); await loadAll(); flash('Client deleted'); } catch (err: any) { flash(err.message, true); } }} className="p-2 text-red-400 shrink-0" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="flex gap-2 items-center">
                      <input placeholder="Logo URL" className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-xs outline-none" value={c.logo_url || ''}
                        onChange={(e) => setClients(clients.map((x) => x.id === c.id ? { ...x, logo_url: e.target.value } : x))}
                        onBlur={async () => { const current = clients.find((x) => x.id === c.id); if (!current) return; try { await updateClient(c.id, { logo_url: current.logo_url }); } catch (err: any) { flash(err.message, true); } }} />
                      <label className="p-2 bg-zinc-800 rounded-lg cursor-pointer hover:bg-zinc-700 shrink-0" title="Upload logo">
                        <Upload className="w-4 h-4" />
                        <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={async (e) => {
                          const f = e.target.files?.[0]; if (!f) return;
                          try {
                            setUploading(true);
                            const url = await uploadMedia(f, `clients/${c.id}-${Date.now()}`);
                            await updateClient(c.id, { logo_url: url }); await loadAll(); flash('Logo updated');
                          } catch (err: any) { flash(err.message, true); }
                          finally { setUploading(false); e.target.value = ''; }
                        }} />
                      </label>
                    </div>
                    {c.logo_url && <img src={c.logo_url} alt={c.name} className="h-8 object-contain" />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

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
  LayoutDashboard, Image, FolderKanban, Settings, Users, Briefcase,
  Plus, Trash2, Save, LogOut, Upload, Eye, EyeOff, ArrowLeft
} from 'lucide-react';

type Tab = 'settings' | 'media' | 'projects' | 'services' | 'clients';

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<Tab>('settings');
  const [message, setMessage] = useState('');

  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_SETTINGS);
  const [projects, setProjects] = useState<Project[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [clients, setClients] = useState<Client[]>([]);

  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) loadAll();
  }, [session]);

  async function loadAll() {
    const [s, p, m, svc, c] = await Promise.all([
      getSiteSettings(),
      getProjects(true),
      getMediaAssetList(),
      getServices(),
      getClients(),
    ]);
    setSettings(s);
    setProjects(p);
    setMedia(m);
    setServices(svc);
    setClients(c);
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

  function flash(msg: string) {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  }

  async function handleFileUpload(file: File, onUrl: (url: string) => void) {
    setUploading(true);
    try {
      const url = await uploadMedia(file);
      onUrl(url);
      flash('File uploaded successfully');
    } catch (err: any) {
      flash(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white p-8">
        <div className="max-w-lg text-center space-y-6">
          <h1 className="font-display text-3xl font-bold">Admin Unavailable</h1>
          <p className="text-zinc-400">
            Supabase is not configured. Add <code className="text-brand-blue">VITE_SUPABASE_URL</code> and{' '}
            <code className="text-brand-blue">VITE_SUPABASE_ANON_KEY</code> to your environment, run the SQL in{' '}
            <code>supabase/schema.sql</code> and <code>supabase/seed.sql</code>, then create an admin user in the Supabase Auth dashboard.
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
        <p className="animate-pulse">Loading…</p>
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
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:border-brand-blue"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none focus:border-brand-blue"
              required
            />
          </div>
          <button type="submit" className="w-full bg-brand-blue text-black font-bold py-4 rounded-xl hover:opacity-90 transition">
            Sign In
          </button>
          <Link to="/" className="block text-center text-zinc-500 text-sm hover:text-white">← Back to site</Link>
        </form>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'settings', label: 'Contact & Settings', icon: Settings },
    { id: 'media', label: 'Media / Images', icon: Image },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'clients', label: 'Clients', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <aside className="w-64 border-r border-zinc-800 p-6 flex flex-col shrink-0">
        <div className="mb-10">
          <p className="font-display font-bold text-lg">SM3 Admin</p>
          <p className="text-xs text-zinc-500 mt-1 truncate">{session.user?.email}</p>
        </div>
        <nav className="space-y-1 flex-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                tab === t.id ? 'bg-brand-blue/10 text-brand-blue' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </nav>
        <div className="space-y-2 pt-6 border-t border-zinc-800">
          <Link to="/" className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white">
            <Eye className="w-4 h-4" /> View Site
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-zinc-500 hover:text-red-400">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        {message && (
          <div className="mb-6 px-4 py-3 bg-brand-green/10 border border-brand-green/30 text-brand-green rounded-xl text-sm">
            {message}
          </div>
        )}

        {tab === 'settings' && (
          <div className="max-w-2xl space-y-8">
            <h2 className="font-display text-2xl font-bold">Contact & Site Settings</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  await updateSiteSettings(settings);
                  flash('Settings saved');
                } catch (err: any) {
                  flash(err.message);
                }
              }}
              className="space-y-6"
            >
              {[
                ['company_name', 'Company Name'],
                ['tagline', 'Tagline'],
                ['phone_primary', 'Primary Phone'],
                ['phone_secondary', 'Secondary Phone'],
                ['email', 'Email'],
                ['location', 'Location'],
                ['whatsapp_number', 'WhatsApp Number (digits only)'],
                ['instagram_url', 'Instagram URL'],
                ['facebook_url', 'Facebook URL'],
                ['linkedin_url', 'LinkedIn URL'],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">{label}</label>
                  <input
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 outline-none focus:border-brand-blue"
                    value={(settings as any)[key] || ''}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Philosophy Body</label>
                <textarea
                  rows={5}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 outline-none focus:border-brand-blue"
                  value={settings.philosophy_body || ''}
                  onChange={(e) => setSettings({ ...settings, philosophy_body: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Logo URL</label>
                <div className="flex gap-3">
                  <input
                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl p-3 outline-none focus:border-brand-blue"
                    value={settings.logo_url || ''}
                    onChange={(e) => setSettings({ ...settings, logo_url: e.target.value })}
                  />
                  <label className="px-4 py-3 bg-zinc-800 rounded-xl cursor-pointer hover:bg-zinc-700 flex items-center gap-2 text-sm">
                    <Upload className="w-4 h-4" />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleFileUpload(f, (url) => setSettings({ ...settings, logo_url: url }));
                      }}
                    />
                  </label>
                </div>
              </div>
              <button type="submit" disabled={uploading} className="flex items-center gap-2 px-6 py-3 bg-brand-blue text-black font-bold rounded-xl">
                <Save className="w-4 h-4" /> Save Settings
              </button>
            </form>
          </div>
        )}

        {tab === 'media' && (
          <div className="space-y-8">
            <h2 className="font-display text-2xl font-bold">Media Assets</h2>
            <p className="text-zinc-500 text-sm">
              These keys map to images used across the website. Upload a new file to replace any image without touching code.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {media.map((asset) => (
                <div key={asset.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                  <div className="aspect-video bg-zinc-800">
                    <img src={asset.url} alt={asset.key} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 space-y-3">
                    <p className="font-mono text-xs text-brand-blue">{asset.key}</p>
                    <p className="text-sm text-zinc-400 truncate">{asset.title || asset.alt_text}</p>
                    <label className="flex items-center justify-center gap-2 w-full py-2 bg-zinc-800 rounded-xl text-sm cursor-pointer hover:bg-zinc-700">
                      <Upload className="w-4 h-4" />
                      Replace Image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          try {
                            setUploading(true);
                            const url = await uploadMedia(f, `media/${asset.key}-${Date.now()}`);
                            await upsertMediaAsset({ key: asset.key, url, title: asset.title || asset.key });
                            await loadAll();
                            flash(`Updated ${asset.key}`);
                          } catch (err: any) {
                            flash(err.message);
                          } finally {
                            setUploading(false);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'projects' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">Projects</h2>
              <button
                onClick={() =>
                  setEditingProject({
                    title: '',
                    tag: '',
                    description: '',
                    detailed_info: '',
                    client: '',
                    project_date: '',
                    services: [],
                    main_image_url: '',
                    gallery_urls: [],
                    is_published: true,
                    sort_order: projects.length + 1,
                  })
                }
                className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-black font-bold rounded-xl text-sm"
              >
                <Plus className="w-4 h-4" /> New Project
              </button>
            </div>

            {editingProject && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    if (editingProject.id) {
                      await updateProject(editingProject.id, editingProject);
                    } else {
                      await createProject(editingProject as any);
                    }
                    setEditingProject(null);
                    await loadAll();
                    flash('Project saved');
                  } catch (err: any) {
                    flash(err.message);
                  }
                }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-bold">{editingProject.id ? 'Edit Project' : 'New Project'}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input placeholder="Title" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.title || ''} onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })} required />
                  <input placeholder="Tag" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.tag || ''} onChange={(e) => setEditingProject({ ...editingProject, tag: e.target.value })} />
                  <input placeholder="Client" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.client || ''} onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })} />
                  <input placeholder="Date" className="bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.project_date || ''} onChange={(e) => setEditingProject({ ...editingProject, project_date: e.target.value })} />
                </div>
                <textarea placeholder="Short description" rows={2} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.description || ''} onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })} />
                <textarea placeholder="Detailed info" rows={4} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3" value={editingProject.detailed_info || ''} onChange={(e) => setEditingProject({ ...editingProject, detailed_info: e.target.value })} />
                <input
                  placeholder="Services (comma separated)"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3"
                  value={(editingProject.services || []).join(', ')}
                  onChange={(e) => setEditingProject({ ...editingProject, services: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })}
                />
                <div className="flex gap-3 items-center">
                  <input
                    placeholder="Main image URL"
                    className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3"
                    value={editingProject.main_image_url || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, main_image_url: e.target.value })}
                  />
                  <label className="px-4 py-3 bg-zinc-800 rounded-xl cursor-pointer hover:bg-zinc-700 flex items-center gap-2 text-sm shrink-0">
                    <Upload className="w-4 h-4" /> Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleFileUpload(f, (url) => setEditingProject({ ...editingProject, main_image_url: url }));
                      }}
                    />
                  </label>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={editingProject.is_published ?? true} onChange={(e) => setEditingProject({ ...editingProject, is_published: e.target.checked })} />
                    Published
                  </label>
                  <input type="number" placeholder="Sort order" className="w-24 bg-zinc-800 border border-zinc-700 rounded-xl p-2" value={editingProject.sort_order ?? 0} onChange={(e) => setEditingProject({ ...editingProject, sort_order: Number(e.target.value) })} />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="px-6 py-2 bg-brand-blue text-black font-bold rounded-xl">Save</button>
                  <button type="button" onClick={() => setEditingProject(null)} className="px-6 py-2 bg-zinc-800 rounded-xl">Cancel</button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                  {p.main_image_url && (
                    <img src={p.main_image_url} alt="" className="w-16 h-16 object-cover rounded-xl shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate">{p.title}</p>
                    <p className="text-xs text-zinc-500">{p.client} · {p.project_date} · {p.is_published ? 'Published' : 'Draft'}</p>
                  </div>
                  <button onClick={() => setEditingProject(p)} className="px-3 py-2 text-sm bg-zinc-800 rounded-lg hover:bg-zinc-700">Edit</button>
                  <button
                    onClick={async () => {
                      if (!confirm('Delete this project?')) return;
                      await deleteProject(p.id);
                      await loadAll();
                      flash('Project deleted');
                    }}
                    className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'services' && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold">Services</h2>
            <p className="text-zinc-500 text-sm">Edit the service cards shown on the website.</p>
            {services.map((svc) => (
              <div key={svc.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3">
                <input className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 font-bold" value={svc.title} onChange={(e) => setServices(services.map((s) => s.id === svc.id ? { ...s, title: e.target.value } : s))} />
                <input className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm" value={svc.subtitle || ''} onChange={(e) => setServices(services.map((s) => s.id === svc.id ? { ...s, subtitle: e.target.value } : s))} placeholder="Subtitle" />
                <textarea rows={3} className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm" value={svc.description || ''} onChange={(e) => setServices(services.map((s) => s.id === svc.id ? { ...s, description: e.target.value } : s))} />
                <input className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-sm" value={svc.cta || ''} onChange={(e) => setServices(services.map((s) => s.id === svc.id ? { ...s, cta: e.target.value } : s))} placeholder="CTA text" />
                <div className="flex gap-3">
                  <button
                    onClick={async () => {
                      await updateService(svc.id, services.find((s) => s.id === svc.id)!);
                      flash('Service updated');
                    }}
                    className="px-4 py-2 bg-brand-blue text-black font-bold rounded-xl text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={async () => {
                      if (!confirm('Delete service?')) return;
                      await deleteService(svc.id);
                      await loadAll();
                    }}
                    className="px-4 py-2 text-red-400 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'clients' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">Clients</h2>
              <button
                onClick={async () => {
                  const name = prompt('Client name');
                  if (!name) return;
                  await createClient({ name, logo_url: null, sort_order: clients.length + 1, is_published: true });
                  await loadAll();
                  flash('Client added');
                }}
                className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-black font-bold rounded-xl text-sm"
              >
                <Plus className="w-4 h-4" /> Add Client
              </button>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {clients.map((c) => (
                <div key={c.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
                  <input
                    className="bg-transparent font-bold outline-none flex-1"
                    value={c.name}
                    onChange={(e) => setClients(clients.map((x) => x.id === c.id ? { ...x, name: e.target.value } : x))}
                    onBlur={async () => {
                      await updateClient(c.id, { name: clients.find((x) => x.id === c.id)?.name });
                    }}
                  />
                  <button
                    onClick={async () => {
                      if (!confirm('Delete client?')) return;
                      await deleteClient(c.id);
                      await loadAll();
                    }}
                    className="p-2 text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

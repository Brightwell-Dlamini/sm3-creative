import { supabase, isSupabaseConfigured } from './supabase';
import type { SiteSettings, MediaAsset, Project, Service, Client } from '../types/database';
import {
  FALLBACK_SETTINGS,
  FALLBACK_PROJECTS,
  FALLBACK_ASSETS,
} from '../types/database';

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured || !supabase) return FALLBACK_SETTINGS;

  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .limit(1)
    .maybeSingle();

  if (error || !data) return FALLBACK_SETTINGS;
  return data as SiteSettings;
}

export async function getMediaAssets(): Promise<Record<string, string>> {
  if (!isSupabaseConfigured || !supabase) return { ...FALLBACK_ASSETS };

  const { data, error } = await supabase
    .from('media_assets')
    .select('key, url');

  if (error || !data) return { ...FALLBACK_ASSETS };

  const map: Record<string, string> = { ...FALLBACK_ASSETS };
  for (const row of data as Pick<MediaAsset, 'key' | 'url'>[]) {
    map[row.key] = row.url;
  }
  return map;
}

export async function getMediaAssetList(): Promise<MediaAsset[]> {
  if (!isSupabaseConfigured || !supabase) {
    return Object.entries(FALLBACK_ASSETS).map(([key, url], i) => ({
      id: key,
      key,
      title: key,
      description: null,
      url,
      alt_text: null,
      sort_order: i,
    }));
  }

  const { data, error } = await supabase
    .from('media_assets')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error || !data) return [];
  return data as MediaAsset[];
}

export async function getProjects(includeUnpublished = false): Promise<Project[]> {
  if (!isSupabaseConfigured || !supabase) return FALLBACK_PROJECTS;

  let query = supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true });

  if (!includeUnpublished) {
    query = query.eq('is_published', true);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) return FALLBACK_PROJECTS;
  return data as Project[];
}

export async function getServices(includeUnpublished = false): Promise<Service[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  let query = supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });

  if (!includeUnpublished) {
    query = query.eq('is_published', true);
  }

  const { data, error } = await query;
  if (error || !data) return [];
  return data as Service[];
}

export async function getClients(includeUnpublished = false): Promise<Client[]> {
  if (!isSupabaseConfigured || !supabase) {
    return [
      'Kingdom of Eswatini', 'SPAR', 'MTN', 'TotalEnergies', 'Mugg & Bean', 'Galp',
      'Waterman', 'Oryx', 'The Gables', 'Movie Zone', 'Fountain', 'Atlanta',
    ].map((name, i) => ({
      id: String(i),
      name,
      logo_url: null,
      sort_order: i + 1,
      is_published: true,
    }));
  }

  let query = supabase
    .from('clients')
    .select('*')
    .order('sort_order', { ascending: true });

  if (!includeUnpublished) {
    query = query.eq('is_published', true);
  }

  const { data, error } = await query;
  if (error || !data) return [];
  return data as Client[];
}

// ---------- Admin mutations ----------

export async function updateSiteSettings(payload: Partial<SiteSettings>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { id: _id, updated_at: _u, ...safe } = payload as SiteSettings & { id?: string };
  const { data: existing } = await supabase.from('site_settings').select('id').limit(1).maybeSingle();
  if (existing?.id) {
    const { error } = await supabase.from('site_settings').update(safe).eq('id', existing.id);
    if (error) throw error;
  } else {
    const { error } = await supabase.from('site_settings').insert(safe);
    if (error) throw error;
  }
}

export async function upsertMediaAsset(payload: Partial<MediaAsset> & { key: string; url: string }) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('media_assets').upsert(payload, { onConflict: 'key' });
  if (error) throw error;
}

export async function deleteMediaAsset(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('media_assets').delete().eq('id', id);
  if (error) throw error;
}

export async function createProject(payload: Omit<Project, 'id' | 'created_at' | 'updated_at'>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('projects').insert(payload).select().single();
  if (error) throw error;
  return data as Project;
}

export async function updateProject(id: string, payload: Partial<Project>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('projects').update(payload).eq('id', id);
  if (error) throw error;
}

export async function deleteProject(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;
}

export async function createService(payload: Omit<Service, 'id' | 'created_at' | 'updated_at'>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('services').insert(payload).select().single();
  if (error) throw error;
  return data as Service;
}

export async function updateService(id: string, payload: Partial<Service>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('services').update(payload).eq('id', id);
  if (error) throw error;
}

export async function deleteService(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('services').delete().eq('id', id);
  if (error) throw error;
}

export async function createClient(payload: Omit<Client, 'id' | 'created_at'>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('clients').insert(payload).select().single();
  if (error) throw error;
  return data as Client;
}

export async function updateClient(id: string, payload: Partial<Client>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('clients').update(payload).eq('id', id);
  if (error) throw error;
}

export async function deleteClient(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('clients').delete().eq('id', id);
  if (error) throw error;
}

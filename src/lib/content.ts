import { getSupabase, isSupabaseConfigured } from './supabase';
import type { SiteSettings, MediaAsset, Project, Service, Client } from '../types/database';
import {
  FALLBACK_SETTINGS,
  FALLBACK_PROJECTS,
  FALLBACK_ASSETS,
} from '../types/database';

export function isDbReady(): boolean {
  return Boolean(isSupabaseConfigured() && getSupabase());
}

function dbError(context: string, error: { message?: string; code?: string; details?: string } | null) {
  const msg = error?.message || 'Unknown database error';
  const code = error?.code ? ` [${error.code}]` : '';
  console.error(`[SM3 content] ${context}:${code}`, error);
  return new Error(`${context}: ${msg}${code}`);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isDbReady()) return FALLBACK_SETTINGS;

  const { data, error } = await getSupabase()!
    .from('site_settings')
    .select('*')
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('[SM3] getSiteSettings', error);
    return FALLBACK_SETTINGS;
  }
  if (!data) return FALLBACK_SETTINGS;
  return data as SiteSettings;
}

export async function getMediaAssets(): Promise<Record<string, string>> {
  if (!isDbReady()) return { ...FALLBACK_ASSETS };

  const { data, error } = await getSupabase()!.from('media_assets').select('key, url');

  if (error) {
    console.error('[SM3] getMediaAssets', error);
    return {};
  }

  const map: Record<string, string> = {};
  for (const row of (data || []) as Pick<MediaAsset, 'key' | 'url'>[]) {
    map[row.key] = row.url;
  }
  for (const [k, v] of Object.entries(FALLBACK_ASSETS)) {
    if (!map[k]) map[k] = v;
  }
  return map;
}

export async function getMediaAssetList(): Promise<MediaAsset[]> {
  if (!isDbReady()) {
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

  const { data, error } = await getSupabase()!
    .from('media_assets')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[SM3] getMediaAssetList', error);
    throw dbError('Could not load media assets', error);
  }
  return (data || []) as MediaAsset[];
}

export async function getProjects(includeUnpublished = false): Promise<Project[]> {
  if (!isDbReady()) {
    return includeUnpublished ? [] : FALLBACK_PROJECTS;
  }

  let query = getSupabase()!.from('projects').select('*').order('sort_order', { ascending: true });

  if (!includeUnpublished) {
    query = query.eq('is_published', true);
  }

  const { data, error } = await query;

  if (error) {
    console.error('[SM3] getProjects', error);
    if (includeUnpublished) throw dbError('Could not load projects', error);
    return [];
  }

  return (data || []) as Project[];
}

export async function getServices(includeUnpublished = false): Promise<Service[]> {
  if (!isDbReady()) return [];

  let query = getSupabase()!.from('services').select('*').order('sort_order', { ascending: true });
  if (!includeUnpublished) query = query.eq('is_published', true);

  const { data, error } = await query;
  if (error) {
    console.error('[SM3] getServices', error);
    if (includeUnpublished) throw dbError('Could not load services', error);
    return [];
  }
  return (data || []) as Service[];
}

export async function getClients(includeUnpublished = false): Promise<Client[]> {
  if (!isDbReady()) return [];

  let query = getSupabase()!.from('clients').select('*').order('sort_order', { ascending: true });
  if (!includeUnpublished) query = query.eq('is_published', true);

  const { data, error } = await query;
  if (error) {
    console.error('[SM3] getClients', error);
    if (includeUnpublished) throw dbError('Could not load clients', error);
    return [];
  }
  return (data || []) as Client[];
}

export async function updateSiteSettings(payload: Partial<SiteSettings>) {
  if (!getSupabase()) throw new Error('Supabase not configured');

  const { id: _id, updated_at: _u, ...safe } = payload as SiteSettings & { id?: string };

  const { data: existing, error: readErr } = await getSupabase()!
    .from('site_settings')
    .select('id')
    .limit(1)
    .maybeSingle();

  if (readErr) throw dbError('Read site_settings failed', readErr);

  if (existing?.id) {
    const { error } = await getSupabase()!.from('site_settings').update(safe).eq('id', existing.id);
    if (error) throw dbError('Update site_settings failed', error);
  } else {
    const { error } = await getSupabase()!.from('site_settings').insert(safe);
    if (error) throw dbError('Insert site_settings failed', error);
  }
}

export async function upsertMediaAsset(payload: Partial<MediaAsset> & { key: string; url: string }) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { id: _id, created_at: _c, updated_at: _u, ...safe } = payload as MediaAsset;
  const { error } = await getSupabase()!.from('media_assets').upsert(safe, { onConflict: 'key' });
  if (error) throw dbError('Upsert media_assets failed', error);
}

export async function deleteMediaAsset(id: string) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { error } = await getSupabase()!.from('media_assets').delete().eq('id', id);
  if (error) throw dbError('Delete media_assets failed', error);
}

export async function createProject(payload: Omit<Project, 'id' | 'created_at' | 'updated_at'>) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { data, error } = await getSupabase()!.from('projects').insert(payload).select().single();
  if (error) throw dbError('Create project failed', error);
  return data as Project;
}

export async function updateProject(id: string, payload: Partial<Project>) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  if (!id || id.length < 10) {
    throw new Error('Invalid project id — this row is not from the database. Run seed.sql first.');
  }
  const { id: _i, created_at: _c, updated_at: _u, ...safe } = payload as Project;
  const { error } = await getSupabase()!.from('projects').update(safe).eq('id', id);
  if (error) throw dbError('Update project failed', error);
}

export async function deleteProject(id: string) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  if (!id || id.length < 10) {
    throw new Error('Invalid project id — this row is not from the database. Run seed.sql first.');
  }
  const { error } = await getSupabase()!.from('projects').delete().eq('id', id);
  if (error) throw dbError('Delete project failed', error);
}

export async function createService(payload: Omit<Service, 'id' | 'created_at' | 'updated_at'>) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { data, error } = await getSupabase()!.from('services').insert(payload).select().single();
  if (error) throw dbError('Create service failed', error);
  return data as Service;
}

export async function updateService(id: string, payload: Partial<Service>) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { id: _i, created_at: _c, updated_at: _u, ...safe } = payload as Service;
  const { error } = await getSupabase()!.from('services').update(safe).eq('id', id);
  if (error) throw dbError('Update service failed', error);
}

export async function deleteService(id: string) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { error } = await getSupabase()!.from('services').delete().eq('id', id);
  if (error) throw dbError('Delete service failed', error);
}

export async function createClient(payload: Omit<Client, 'id' | 'created_at'>) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { data, error } = await getSupabase()!.from('clients').insert(payload).select().single();
  if (error) throw dbError('Create client failed', error);
  return data as Client;
}

export async function updateClient(id: string, payload: Partial<Client>) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { id: _i, created_at: _c, ...safe } = payload as Client;
  const { error } = await getSupabase()!.from('clients').update(safe).eq('id', id);
  if (error) throw dbError('Update client failed', error);
}

export async function deleteClient(id: string) {
  if (!getSupabase()) throw new Error('Supabase not configured');
  const { error } = await getSupabase()!.from('clients').delete().eq('id', id);
  if (error) throw dbError('Delete client failed', error);
}

export async function checkDatabaseHealth(): Promise<{
  configured: boolean;
  tablesReachable: boolean;
  seeded: boolean;
  message: string;
  details: string[];
}> {
  const details: string[] = [];

  if (!isDbReady()) {
    return {
      configured: false,
      tablesReachable: false,
      seeded: false,
      message: 'Supabase env vars missing (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).',
      details,
    };
  }

  details.push('Client configured');

  try {
    const { error: pErr, count: pCount } = await getSupabase()!
      .from('projects')
      .select('*', { count: 'exact', head: true });

    if (pErr) {
      details.push(`projects table error: ${pErr.message}`);
      return {
        configured: true,
        tablesReachable: false,
        seeded: false,
        message: `Tables not reachable: ${pErr.message}. Run schema.sql in the Supabase SQL editor.`,
        details,
      };
    }

    details.push(`projects rows: ${pCount ?? 0}`);

    const { count: sCount } = await getSupabase()!
      .from('site_settings')
      .select('*', { count: 'exact', head: true });

    details.push(`site_settings rows: ${sCount ?? 0}`);

    const { count: mCount } = await getSupabase()!
      .from('media_assets')
      .select('*', { count: 'exact', head: true });

    details.push(`media_assets rows: ${mCount ?? 0}`);

    const seeded = (pCount ?? 0) > 0 || (sCount ?? 0) > 0 || (mCount ?? 0) > 0;

    return {
      configured: true,
      tablesReachable: true,
      seeded,
      message: seeded
        ? 'Connected to Supabase — data is live.'
        : 'Connected, but tables are empty. Run supabase/seed.sql in the SQL editor.',
      details,
    };
  } catch (e: any) {
    details.push(e?.message || String(e));
    return {
      configured: true,
      tablesReachable: false,
      seeded: false,
      message: e?.message || 'Unexpected database error',
      details,
    };
  }
}

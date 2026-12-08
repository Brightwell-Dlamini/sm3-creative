import { supabase, isSupabaseConfigured } from './supabase';
import type { SiteSettings, MediaAsset, Project, Service, Client } from '../types/database';
import {
  FALLBACK_SETTINGS,
  FALLBACK_PROJECTS,
  FALLBACK_ASSETS,
} from '../types/database';

/** True when the browser has a valid Supabase client (env vars present). */
export function isDbReady(): boolean {
  return Boolean(isSupabaseConfigured && supabase);
}

function dbError(context: string, error: { message?: string; code?: string; details?: string } | null) {
  const msg = error?.message || 'Unknown database error';
  const code = error?.code ? ` [${error.code}]` : '';
  console.error(`[SM3 content] ${context}:${code}`, error);
  return new Error(`${context}: ${msg}${code}`);
}

// ---------- Public reads (fallback-safe for the live site) ----------

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isDbReady() || !supabase) return FALLBACK_SETTINGS;

  const { data, error } = await supabase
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
  if (!isDbReady() || !supabase) return { ...FALLBACK_ASSETS };

  const { data, error } = await supabase.from('media_assets').select('key, url');

  if (error || !data) {
    console.error('[SM3] getMediaAssets', error);
    return { ...FALLBACK_ASSETS };
  }

  const map: Record<string, string> = { ...FALLBACK_ASSETS };
  for (const row of data as Pick<MediaAsset, 'key' | 'url'>[]) {
    map[row.key] = row.url;
  }
  return map;
}

/**
 * Admin media list — returns DB rows only. Empty array if table empty or error.
 * Does NOT inject fallbacks (those look like real rows and break CRUD).
 */
export async function getMediaAssetList(): Promise<MediaAsset[]> {
  if (!isDbReady() || !supabase) {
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

  if (error) {
    console.error('[SM3] getMediaAssetList', error);
    throw dbError('Could not load media assets', error);
  }
  return (data || []) as MediaAsset[];
}

/**
 * Projects for the public site. Falls back to hardcoded list when DB is empty
 * so the marketing site never looks broken.
 *
 * When includeUnpublished=true (Admin), returns ONLY real DB rows — never fallbacks.
 * Empty table → empty array so Admin does not try to update fake ids.
 */
export async function getProjects(includeUnpublished = false): Promise<Project[]> {
  if (!isDbReady() || !supabase) {
    return includeUnpublished ? [] : FALLBACK_PROJECTS;
  }

  let query = supabase.from('projects').select('*').order('sort_order', { ascending: true });

  if (!includeUnpublished) {
    query = query.eq('is_published', true);
  }

  const { data, error } = await query;

  if (error) {
    console.error('[SM3] getProjects', error);
    if (includeUnpublished) throw dbError('Could not load projects', error);
    return FALLBACK_PROJECTS;
  }

  if (!data || data.length === 0) {
    return includeUnpublished ? [] : FALLBACK_PROJECTS;
  }

  return data as Project[];
}

export async function getServices(includeUnpublished = false): Promise<Service[]> {
  if (!isDbReady() || !supabase) return [];

  let query = supabase.from('services').select('*').order('sort_order', { ascending: true });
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
  if (!isDbReady() || !supabase) {
    if (includeUnpublished) return [];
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

  let query = supabase.from('clients').select('*').order('sort_order', { ascending: true });
  if (!includeUnpublished) query = query.eq('is_published', true);

  const { data, error } = await query;
  if (error) {
    console.error('[SM3] getClients', error);
    if (includeUnpublished) throw dbError('Could not load clients', error);
    return [];
  }
  return (data || []) as Client[];
}

// ---------- Admin mutations (always throw on failure — never silent) ----------

export async function updateSiteSettings(payload: Partial<SiteSettings>) {
  if (!supabase) throw new Error('Supabase not configured');

  const { id: _id, updated_at: _u, ...safe } = payload as SiteSettings & { id?: string };

  const { data: existing, error: readErr } = await supabase
    .from('site_settings')
    .select('id')
    .limit(1)
    .maybeSingle();

  if (readErr) throw dbError('Read site_settings failed', readErr);

  if (existing?.id) {
    const { error } = await supabase.from('site_settings').update(safe).eq('id', existing.id);
    if (error) throw dbError('Update site_settings failed', error);
  } else {
    const { error } = await supabase.from('site_settings').insert(safe);
    if (error) throw dbError('Insert site_settings failed', error);
  }
}

export async function upsertMediaAsset(payload: Partial<MediaAsset> & { key: string; url: string }) {
  if (!supabase) throw new Error('Supabase not configured');
  const { id: _id, created_at: _c, updated_at: _u, ...safe } = payload as MediaAsset;
  const { error } = await supabase.from('media_assets').upsert(safe, { onConflict: 'key' });
  if (error) throw dbError('Upsert media_assets failed', error);
}

export async function deleteMediaAsset(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('media_assets').delete().eq('id', id);
  if (error) throw dbError('Delete media_assets failed', error);
}

export async function createProject(payload: Omit<Project, 'id' | 'created_at' | 'updated_at'>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('projects').insert(payload).select().single();
  if (error) throw dbError('Create project failed', error);
  return data as Project;
}

export async function updateProject(id: string, payload: Partial<Project>) {
  if (!supabase) throw new Error('Supabase not configured');
  if (!id || id.length < 10) {
    throw new Error('Invalid project id — this row is not from the database. Run seed.sql first.');
  }
  const { id: _i, created_at: _c, updated_at: _u, ...safe } = payload as Project;
  const { error } = await supabase.from('projects').update(safe).eq('id', id);
  if (error) throw dbError('Update project failed', error);
}

export async function deleteProject(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  if (!id || id.length < 10) {
    throw new Error('Invalid project id — this row is not from the database. Run seed.sql first.');
  }
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw dbError('Delete project failed', error);
}

export async function createService(payload: Omit<Service, 'id' | 'created_at' | 'updated_at'>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('services').insert(payload).select().single();
  if (error) throw dbError('Create service failed', error);
  return data as Service;
}

export async function updateService(id: string, payload: Partial<Service>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { id: _i, created_at: _c, updated_at: _u, ...safe } = payload as Service;
  const { error } = await supabase.from('services').update(safe).eq('id', id);
  if (error) throw dbError('Update service failed', error);
}

export async function deleteService(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('services').delete().eq('id', id);
  if (error) throw dbError('Delete service failed', error);
}

export async function createClient(payload: Omit<Client, 'id' | 'created_at'>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('clients').insert(payload).select().single();
  if (error) throw dbError('Create client failed', error);
  return data as Client;
}

export async function updateClient(id: string, payload: Partial<Client>) {
  if (!supabase) throw new Error('Supabase not configured');
  const { id: _i, created_at: _c, ...safe } = payload as Client;
  const { error } = await supabase.from('clients').update(safe).eq('id', id);
  if (error) throw dbError('Update client failed', error);
}

export async function deleteClient(id: string) {
  if (!supabase) throw new Error('Supabase not configured');
  const { error } = await supabase.from('clients').delete().eq('id', id);
  if (error) throw dbError('Delete client failed', error);
}

/**
 * Quick health check for Admin: can we read tables and is seed present?
 */
export async function checkDatabaseHealth(): Promise<{
  configured: boolean;
  tablesReachable: boolean;
  seeded: boolean;
  message: string;
  details: string[];
}> {
  const details: string[] = [];

  if (!isDbReady() || !supabase) {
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
    const { error: pErr, count: pCount } = await supabase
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

    const { count: sCount } = await supabase
      .from('site_settings')
      .select('*', { count: 'exact', head: true });

    details.push(`site_settings rows: ${sCount ?? 0}`);

    const { count: mCount } = await supabase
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

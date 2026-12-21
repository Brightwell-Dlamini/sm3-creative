import { createClient, SupabaseClient } from '@supabase/supabase-js';

declare global {
  interface Window {
    __SM3_ENV__?: {
      VITE_SUPABASE_URL?: string;
      VITE_SUPABASE_ANON_KEY?: string;
    };
  }
}

/** Read env from runtime inject (Hostinger) first, then Vite build-time. */
function readEnv(key: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_ANON_KEY'): string | undefined {
  try {
    const fromWindow = typeof window !== 'undefined' ? window.__SM3_ENV__?.[key] : undefined;
    if (fromWindow && String(fromWindow).trim()) return String(fromWindow).trim();
  } catch {
    /* ignore */
  }
  const fromVite = import.meta.env[key] as string | undefined;
  if (fromVite && String(fromVite).trim()) return String(fromVite).trim();
  return undefined;
}

export function getSupabaseUrl(): string | undefined {
  return readEnv('VITE_SUPABASE_URL');
}

export function getSupabaseAnonKey(): string | undefined {
  return readEnv('VITE_SUPABASE_ANON_KEY');
}

export function isSupabaseConfigured(): boolean {
  // If we already have a live client, treat as configured (avoids env race after login)
  if (client) return true;
  const url = getSupabaseUrl();
  const key = getSupabaseAnonKey();
  return Boolean(url && key && url.startsWith('http'));
}

let client: SupabaseClient | null = null;

/**
 * Single shared client for the whole SPA.
 * Never recreates after first success — recreating wipes the auth session from memory
 * and kicks the user out of /admin.
 */
export function getSupabase(): SupabaseClient | null {
  if (client) return client;

  const url = getSupabaseUrl();
  const key = getSupabaseAnonKey();
  if (!url || !key || !url.startsWith('http')) return null;

  client = createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
      storageKey: 'sm3-auth',
    },
  });

  if (typeof console !== 'undefined') {
    console.info(
      '[SM3] Supabase client ready',
      url.replace(/https?:\/\//, '').split('.')[0] + '.…'
    );
  }

  return client;
}

/** @deprecated use getSupabase() */
export const supabase = null as unknown as SupabaseClient | null;

/** Upload a file to the public media bucket. Returns the public URL. */
export async function uploadMedia(file: File, path?: string): Promise<string> {
  const sb = getSupabase();
  if (!sb) throw new Error('Supabase is not configured');

  const ext = file.name.split('.').pop() || 'bin';
  const filePath = path || `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await sb.storage.from('media').upload(filePath, file, {
    cacheControl: '3600',
    upsert: true,
  });

  if (error) throw error;

  const { data } = sb.storage.from('media').getPublicUrl(filePath);
  return data.publicUrl;
}

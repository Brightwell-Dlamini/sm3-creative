import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured =
  Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http'));

let client: SupabaseClient | null = null;

if (isSupabaseConfigured) {
  client = createClient(supabaseUrl!, supabaseAnonKey!);
}

export const supabase = client;

/** Upload a file to the public media bucket. Returns the public URL. */
export async function uploadMedia(file: File, path?: string): Promise<string> {
  if (!supabase) throw new Error('Supabase is not configured');

  const ext = file.name.split('.').pop() || 'bin';
  const filePath = path || `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage.from('media').upload(filePath, file, {
    cacheControl: '3600',
    upsert: true,
  });

  if (error) throw error;

  const { data } = supabase.storage.from('media').getPublicUrl(filePath);
  return data.publicUrl;
}

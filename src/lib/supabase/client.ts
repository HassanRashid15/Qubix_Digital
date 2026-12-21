import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type SupabaseClientPublic = SupabaseClient<any, any>;

export function getSupabaseUrl(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
}

export function getSupabaseAnonKey(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';
}

export const supabase = (() => {
  const url = getSupabaseUrl();
  const anonKey = getSupabaseAnonKey();
  if (!url || !anonKey) {
    console.warn('Supabase env vars missing');
    return null;
  }
  return createClient(url, anonKey) as SupabaseClientPublic;
})();

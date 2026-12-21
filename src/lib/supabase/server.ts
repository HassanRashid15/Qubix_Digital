import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { ProjectRow } from '@/lib/supabase/types';

export type SupabaseServerClient = SupabaseClient<{ public: { Tables: { projects: { Row: ProjectRow } } } }>;

export function getSupabaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SUPABASE_URL as string)?.trim() ?? '';
}

/** Returns the best available key: service role (bypasses RLS) or anon key fallback. */
function getSupabaseServerKey(): string {
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY as string)?.trim();
  if (serviceRoleKey) return serviceRoleKey;
  return (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string)?.trim() ?? '';
}

export function getSupabaseConfigError(): string | null {
  const url = getSupabaseUrl();
  const key = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string)?.trim();

  if (!url || !key) {
    return 'Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment.';
  }

  if (!url.startsWith('https://')) {
    return `Supabase URL must use HTTPS (current: ${url || '(empty)'}).`;
  }

  return null;
}

export function createSupabaseServerClient(): SupabaseServerClient {
  const configError = getSupabaseConfigError();
  if (configError) {
    throw new Error(configError);
  }

  const url = getSupabaseUrl();
  // Use service role key on the server to bypass RLS policies.
  // This is safe because this client is only ever created in API routes (server-side),
  // never exposed to the browser.
  const key = getSupabaseServerKey();

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  }) as SupabaseServerClient;
}

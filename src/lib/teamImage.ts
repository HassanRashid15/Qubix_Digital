const UNREACHABLE_HOSTS = /^(localhost|127\.0\.0\.1|orbix\.test)$/i;

function getSupabasePublicUrl(bucketPath: string): string {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
  if (!base) return '';
  const path = bucketPath.replace(/^\//, '');
  return `${base}/storage/v1/object/public/${path}`;
}

function isUnreachableImageUrl(url: string): boolean {
  const lower = url.toLowerCase();

  if (lower.startsWith('/wp-content/') || lower.includes('/wp-content/uploads/')) {
    return !lower.includes('supabase.co');
  }

  try {
    const parsed = lower.startsWith('//')
      ? new URL(`https:${url.trim()}`)
      : new URL(url.trim());
    return UNREACHABLE_HOSTS.test(parsed.hostname);
  } catch {
    return lower.includes('wp-content');
  }
}

/** Normalize team member image URLs from Supabase (storage paths, external URLs). */
export function resolveTeamImageUrl(url?: string | null): string {
  if (!url?.trim()) return '';

  const trimmed = url.trim();
  if (isUnreachableImageUrl(trimmed)) return '';

  if (trimmed.startsWith('//')) {
    const withProtocol = `https:${trimmed}`;
    return isUnreachableImageUrl(withProtocol) ? '' : withProtocol;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const path = trimmed.replace(/^\//, '');
  if (path.startsWith('teams/')) {
    return getSupabasePublicUrl(path);
  }

  if (/\.(jpe?g|png|gif|webp|svg)$/i.test(path) && !path.includes('://')) {
    return getSupabasePublicUrl(`teams/${path}`);
  }

  return trimmed;
}

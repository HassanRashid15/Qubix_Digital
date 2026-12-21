import type { RawTeamMember } from '@/types/team';
import type { TeamRow } from '@/lib/supabase/types';
import { resolveTeamImageUrl } from '@/lib/teamImage';
import { createSupabaseServerClient } from '@/lib/supabase/server';

function mapRowToRawTeamMember(row: TeamRow): RawTeamMember {
  return {
    id: row.slug,
    slug: row.slug,
    name: row.name,
    role: row.role,
    bio: row.bio ?? '',
    image: resolveTeamImageUrl(row.image),
    mission: row.mission ?? '',
    goals: row.goals ?? [],
    expertise: row.expertise ?? [],
    achievements: row.achievements ?? [],
    social: row.social ?? {},
  };
}

export async function fetchTeamsServer(
  perPage: number,
  page: number,
): Promise<{
  members: RawTeamMember[];
  total: number;
  totalPages: number;
}> {
  const supabase = createSupabaseServerClient();
  const safePerPage = Math.min(Math.max(perPage, 1), 100);
  const safePage = Math.max(page, 1);
  const from = (safePage - 1) * safePerPage;
  const to = from + safePerPage - 1;

  const { data, error, count } = await supabase
    .from('teams')
    .select('*', { count: 'exact' })
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    throw new Error(`Supabase error: ${error.message}`);
  }

  const rows = (data ?? []) as TeamRow[];
  const total = count ?? rows.length;
  const totalPages = Math.max(1, Math.ceil(total / safePerPage));

  return {
    members: rows.map(mapRowToRawTeamMember),
    total,
    totalPages,
  };
}

export async function fetchTeamBySlugServer(slug: string): Promise<RawTeamMember | null> {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from('teams')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // Not found
      return null;
    }
    throw new Error(`Supabase error: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  return mapRowToRawTeamMember(data as TeamRow);
}

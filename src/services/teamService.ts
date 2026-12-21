import type { RawTeamMember, TeamMember } from '@/types/team';
import { resolveTeamImageUrl } from '@/lib/teamImage';

export function normalizeTeamMember(raw: RawTeamMember): TeamMember {
  return {
    ...raw,
    id: raw.slug,
    slug: raw.slug,
    name: raw.name,
    role: raw.role,
    bio: raw.bio ?? '',
    image: resolveTeamImageUrl(raw.image),
    mission: raw.mission ?? '',
    goals: raw.goals ?? [],
    expertise: raw.expertise ?? [],
    achievements: raw.achievements ?? [],
    social: raw.social ?? {},
  };
}

async function fetchTeamsFromApi(
  perPage: number,
  page: number,
): Promise<{ members: RawTeamMember[]; total: number; totalPages: number }> {
  const res = await fetch(
    `/api/teams?per_page=${perPage}&page=${page}`,
    { cache: 'no-store' },
  );

  const data = (await res.json()) as {
    members: RawTeamMember[];
    total: number;
    totalPages: number;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error ?? `API returned ${res.status}`);
  }

  return {
    members: data.members ?? [],
    total: data.total ?? 0,
    totalPages: data.totalPages ?? 1,
  };
}

async function fetchTeamFromApi(slug: string): Promise<RawTeamMember | null> {
  const res = await fetch(`/api/teams/${slug}`, { cache: 'no-store' });

  if (res.status === 404) {
    return null;
  }

  const data = (await res.json()) as {
    member: RawTeamMember | null;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error ?? `API returned ${res.status}`);
  }

  return data.member ?? null;
}

export async function fetchTeams(
  perPage = 12,
  page = 1,
  force = false,
): Promise<{ members: TeamMember[]; error: string | null; total: number; totalPages: number }> {
  try {
    const result = await fetchTeamsFromApi(perPage, page);
    const members = result.members.map(normalizeTeamMember);
    return {
      members,
      error: null,
      total: result.total,
      totalPages: result.totalPages,
    };
  } catch (error) {
    return {
      members: [],
      error: error instanceof Error ? error.message : 'Failed to load team members',
      total: 0,
      totalPages: 1,
    };
  }
}

export async function fetchTeamBySlug(
  slug: string,
): Promise<{ member: TeamMember | null; error: string | null }> {
  try {
    const rawMember = await fetchTeamFromApi(slug);
    if (!rawMember) {
      return { member: null, error: null };
    }
    const member = normalizeTeamMember(rawMember);
    return { member, error: null };
  } catch (error) {
    return {
      member: null,
      error: error instanceof Error ? error.message : 'Failed to load team member',
    };
  }
}

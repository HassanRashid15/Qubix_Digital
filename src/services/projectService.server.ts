import type { RawProject } from '@/types/project';
import type { ProjectRow } from '@/lib/supabase/types';
import { createSupabaseServerClient } from '@/lib/supabase/server';

function mapRowToRawProject(row: ProjectRow): RawProject {
  const screenshots = row.screenshots ?? [];

  return {
    id: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? '',
    description: row.description ?? '',
    tags: row.tags ?? [],
    image: row.cover_image_url || screenshots[0] || '',
    live: row.live_url ?? '',
    github: row.github_url ?? '',
    logo: row.logo_url ?? undefined,
    about: row.about ?? '',
    aboutCopy: row.about_copy ?? '',
    resultScreenshots: screenshots,
    caseStudy: row.case_study ?? undefined,
  };
}

export async function fetchProjectsServer(
  perPage: number,
  page: number,
): Promise<{
  projects: RawProject[];
  total: number;
  totalPages: number;
}> {
  const supabase = createSupabaseServerClient();
  const safePerPage = Math.min(Math.max(perPage, 1), 100);
  const safePage = Math.max(page, 1);
  const from = (safePage - 1) * safePerPage;
  const to = from + safePerPage - 1;

  const { data, error, count } = await supabase
    .from('projects')
    .select('*', { count: 'exact' })
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    throw new Error(`Supabase error: ${error.message}`);
  }

  const rows = (data ?? []) as ProjectRow[];
  const total = count ?? rows.length;
  const totalPages = Math.max(1, Math.ceil(total / safePerPage));

  return {
    projects: rows.map(mapRowToRawProject),
    total,
    totalPages,
  };
}

/** @deprecated Use fetchProjectsServer — kept for import script compatibility */
export const fetchWordPressProjectsServer = fetchProjectsServer;

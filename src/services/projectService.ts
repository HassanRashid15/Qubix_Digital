import type {
  FetchProjectsResult,
  Project,
  ProjectCategory,
  RawProject,
} from '@/types/project';

let projectsCache: Project[] | null = null;

export function resolveAssetUrl(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  return trimmed;
}

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter(Boolean).map(String);
  if (typeof value === 'string' && value.trim()) {
    return value.split(',').map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

function asText(value: string | string[] | undefined): string {
  if (!value) return '';
  return Array.isArray(value) ? value.join(' ') : value;
}

function asList(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export function inferProjectCategory(tags: string[]): ProjectCategory {
  const joined = tags.join(' ').toLowerCase();
  if (
    joined.includes('figma') ||
    joined.includes('ui/ux') ||
    joined.includes('design system') ||
    joined.includes('design')
  ) {
    return 'design';
  }
  if (joined.includes('brand')) return 'branding';
  return 'web';
}

function categoryLabel(category: ProjectCategory): string {
  if (category === 'design') return 'UI/UX Design';
  if (category === 'branding') return 'Branding';
  return 'Web Development';
}

function extractYear(duration?: string): string {
  if (!duration) return '';
  const match = duration.match(/\b(20\d{2})\b/);
  return match?.[1] ?? '';
}

export function normalizeProject(raw: RawProject): Project {
  const tags = toStringArray(raw.tags);
  const category = inferProjectCategory(tags);
  const overview = raw.caseStudy?.overview;
  const image = raw.image?.trim() ? resolveAssetUrl(raw.image) : '';
  const screenshots = (raw.resultScreenshots ?? [])
    .map((url) => url?.trim())
    .filter(Boolean)
    .map(resolveAssetUrl);

  return {
    ...raw,
    id: String(raw.id),
    title: raw.title,
    subtitle: raw.subtitle ?? '',
    description: raw.description ?? '',
    tags,
    image: image || screenshots[0] || '',
    logo: raw.logo?.trim() ? resolveAssetUrl(raw.logo) : undefined,
    live: raw.live,
    liveUrl: raw.live?.trim() ? resolveAssetUrl(raw.live) : '',
    github: raw.github,
    resultScreenshots: screenshots,
    gallery: screenshots,
    category,
    categoryLabel: categoryLabel(category),
    client: overview?.client ?? '',
    industry: overview?.industry ?? '',
    teamSize: overview?.teamSize ?? '',
    duration: overview?.duration ?? '',
    year: extractYear(overview?.duration),
    caseStudy: raw.caseStudy,
  };
}

export function getProjectChallenge(project: Project): string {
  const overview = project.caseStudy?.overview?.challenge;
  if (overview) return overview;
  return asText(project.caseStudy?.challenge);
}

export function getProjectSolution(project: Project): string {
  const overview = project.caseStudy?.overview?.solution;
  if (overview) return overview;
  return asText(project.caseStudy?.solution);
}

export function getProjectResults(project: Project): string[] {
  if (project.caseStudy?.results?.length) return project.caseStudy.results;
  const impact = project.caseStudy?.overview?.impact;
  return impact ? [impact] : [];
}

export function getProjectChallengeList(project: Project): string[] {
  const list = asList(project.caseStudy?.challenge);
  if (list.length) return list;
  const text = getProjectChallenge(project);
  return text ? [text] : [];
}

export function getProjectSolutionList(project: Project): string[] {
  const list = asList(project.caseStudy?.solution);
  if (list.length) return list;
  const text = getProjectSolution(project);
  return text ? [text] : [];
}

/** CMS `about` field, falling back to description. */
export function getProjectAbout(project: Project): string {
  return project.about?.trim() || project.description?.trim() || '';
}

/** CMS `about_copy`, or lines built from case study overview. */
export function getProjectOrganizationContent(project: Project): string[] {
  const copy = project.aboutCopy?.trim();
  if (copy) {
    return copy
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
  }

  const lines: string[] = [];
  const { client, industry, duration, teamSize } = project;

  if (client && industry) {
    lines.push(`Our work with ${client} in the ${industry} industry.`);
  } else if (client) {
    lines.push(`Our work with ${client}.`);
  }

  if (duration && teamSize) {
    lines.push(`The project spanned ${duration} with a team of ${teamSize}.`);
  } else if (duration) {
    lines.push(`The project spanned ${duration}.`);
  }

  return lines;
}

/** Screenshot gallery URLs from project data. */
export function getProjectGalleryImages(project: Project): string[] {
  return (project.resultScreenshots ?? [])
    .map((url) => (url.startsWith('http') ? url : resolveAssetUrl(url)))
    .filter(Boolean);
}

async function fetchProjectsFromApi(
  perPage: number,
  page: number,
): Promise<{ projects: RawProject[]; total: number; totalPages: number }> {
  const res = await fetch(
    `/api/projects?per_page=${perPage}&page=${page}`,
    { cache: 'no-store' },
  );

  const data = (await res.json()) as {
    projects: RawProject[];
    total: number;
    totalPages: number;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error ?? `API returned ${res.status}`);
  }

  return {
    projects: data.projects ?? [],
    total: data.total ?? 0,
    totalPages: data.totalPages ?? 1,
  };
}

export async function fetchProjects(options?: {
  perPage?: number;
  page?: number;
  force?: boolean;
}): Promise<FetchProjectsResult> {
  const perPage = options?.perPage ?? 100;
  const page = options?.page ?? 1;

  if (!options?.force && projectsCache) {
    const start = (page - 1) * perPage;
    const slice = projectsCache.slice(start, start + perPage);
    return {
      projects: slice,
      error: null,
      total: projectsCache.length,
      totalPages: Math.max(1, Math.ceil(projectsCache.length / perPage)),
    };
  }

  try {
    const { projects: raw, total, totalPages } = await fetchProjectsFromApi(100, 1);
    const projects = raw.map(normalizeProject);
    projectsCache = projects;

    const start = (page - 1) * perPage;
    const slice = projects.slice(start, start + perPage);

    return {
      projects: slice,
      error: null,
      total,
      totalPages: Math.max(1, Math.ceil(projects.length / perPage)),
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch projects from Supabase';

    return {
      projects: [],
      error: message,
      total: 0,
      totalPages: 1,
    };
  }
}

export async function fetchProjectById(id: string): Promise<Project | null> {
  const { projects } = await fetchProjects();
  return projects.find((project) => project.id === id) ?? null;
}

export function clearProjectsCache(): void {
  projectsCache = null;
}

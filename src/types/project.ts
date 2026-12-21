export type ProjectCategory = 'web' | 'design' | 'branding';

export interface ProjectCaseStudyOverview {
  challenge?: string;
  solution?: string;
  impact?: string;
  client?: string;
  industry?: string;
  duration?: string;
  teamSize?: string;
}

export interface ProjectCaseStudy {
  painPoints?: string[];
  overview?: ProjectCaseStudyOverview;
  challenge?: string | string[];
  solution?: string | string[];
  process?: string[];
  results?: string[];
  technical?: string[];
}

/** CMS project record shape (Supabase `projects` table). */
export interface RawProject {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  image: string;
  live?: string;
  github?: string;
  logo?: string;
  about?: string;
  aboutCopy?: string;
  resultScreenshots?: string[];
  caseStudy?: ProjectCaseStudy;
}

export interface Project extends RawProject {
  tags: string[];
  category: ProjectCategory;
  categoryLabel: string;
  client: string;
  industry: string;
  teamSize: string;
  duration: string;
  year: string;
  gallery: string[];
  liveUrl: string;
}

export interface FetchProjectsResult {
  projects: Project[];
  error: string | null;
  total: number;
  totalPages: number;
}

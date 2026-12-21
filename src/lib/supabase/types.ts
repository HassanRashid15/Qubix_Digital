import type { ProjectCaseStudy } from '@/types/project';
import type { TeamSocial } from '@/types/team';

export interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  about: string | null;
  about_copy: string | null;
  live_url: string | null;
  github_url: string | null;
  logo_url: string | null;
  cover_image_url: string | null;
  screenshots: string[] | null;
  tags: string[] | null;
  case_study: ProjectCaseStudy | null;
  category: string | null;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface TeamRow {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string | null;
  image: string | null;
  mission: string | null;
  goals: string[] | null;
  expertise: string[] | null;
  achievements: string[] | null;
  social: TeamSocial | null;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  icon: string | null;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface BlogPostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

// Storage bucket structure for project images
export interface ProjectStoragePaths {
  logo: string; // projects/{id}/logo.{ext}
  cover: string; // projects/{id}/cover.{ext}
  screenshots: string[]; // projects/{id}/screenshots/{index}.{ext}
}

export const STORAGE_BUCKET = 'projects';
export const STORAGE_PATHS = {
  logo: (projectId: string, filename: string) => `${STORAGE_BUCKET}/${projectId}/logo/${filename}`,
  cover: (projectId: string, filename: string) => `${STORAGE_BUCKET}/${projectId}/cover/${filename}`,
  screenshot: (projectId: string, index: number, filename: string) => `${STORAGE_BUCKET}/${projectId}/screenshots/${index}/${filename}`,
  projectFolder: (projectId: string) => `${STORAGE_BUCKET}/${projectId}`,
} as const;

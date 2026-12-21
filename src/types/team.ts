export interface TeamSocial {
  linkedin?: string;
  twitter?: string;
  github?: string;
  email?: string;
}

/** CMS team member record shape (Supabase `teams` table). */
export interface RawTeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio?: string;
  image?: string;
  mission?: string;
  goals?: string[];
  expertise?: string[];
  achievements?: string[];
  social?: TeamSocial;
}

export interface TeamMember extends RawTeamMember {
  goals: string[];
  expertise: string[];
  achievements: string[];
  social: TeamSocial;
}

export interface FetchTeamsResult {
  members: TeamMember[];
  error: string | null;
  total: number;
  totalPages: number;
}

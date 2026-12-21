import { useState, useEffect, useCallback } from 'react';
import type { TeamMember } from '@/types/team';
import { fetchTeams, fetchTeamBySlug } from '@/services/teamService';

export interface UseTeamsResult {
  members: TeamMember[];
  loading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
  refetch: () => void;
}

export interface UseTeamResult {
  member: TeamMember | null;
  loading: boolean;
  error: string | null;
  members: TeamMember[];
}

export function useTeams(perPage = 12, page = 1): UseTeamsResult {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((value) => value + 1), []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchTeams(perPage, page, tick > 0)
      .then((result) => {
        if (cancelled) return;
        setMembers(result.members);
        setError(result.error);
        setTotal(result.total);
        setTotalPages(result.totalPages);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message ?? 'Failed to load team members');
        setMembers([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [perPage, page, tick]);

  return { members, loading, error, total, totalPages, refetch };
}

export function useTeam(slug: string | null | undefined): UseTeamResult {
  const [member, setMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [members, setMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    // Fetch all team members for the "More Team" section
    fetchTeams(100, 1)
      .then((result) => {
        if (cancelled) return;
        setMembers(result.members);
      })
      .catch(() => {
        // Ignore errors for the list
      });

    // Fetch specific team member
    if (slug) {
      fetchTeamBySlug(slug)
        .then((result) => {
          if (cancelled) return;
          setMember(result.member);
          setError(result.error);
        })
        .catch((err: Error) => {
          if (cancelled) return;
          setError(err.message ?? 'Failed to load team member');
          setMember(null);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    } else {
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { member, loading, error, members };
}

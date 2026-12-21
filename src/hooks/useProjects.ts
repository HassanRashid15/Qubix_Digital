

'use client';

import { useState, useEffect, useCallback } from 'react';
import { fetchProjects } from '@/services/projectService';
import type { Project } from '@/types/project';

export interface UseProjectsResult {
  projects: Project[];
  loading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
  refetch: () => void;
}

export function useProjects(perPage = 12, page = 1): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((value) => value + 1), []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchProjects({ perPage, page, force: tick > 0 })
      .then((result) => {
        if (cancelled) return;
        setProjects(result.projects);
        setError(result.error);
        setTotal(result.total);
        setTotalPages(result.totalPages);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message ?? 'Failed to load projects');
        setProjects([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [perPage, page, tick]);

  return { projects, loading, error, total, totalPages, refetch };
}

export function useProject(id?: string) {
  const { projects, loading, error } = useProjects(100, 1);
  const project = id ? projects.find((item) => item.id === id) : undefined;

  return { project, loading, error, projects };
}

/** @deprecated Use useProjects */
export const useWordPressProjects = useProjects;

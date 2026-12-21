import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { fetchProjectsServer } from '@/services/projectService.server';
import { getSupabaseConfigError, getSupabaseUrl } from '@/lib/supabase/server';
import { generalApiRateLimit } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

// Validation schema
const projectsQuerySchema = z.object({
  per_page: z.coerce.number().int().positive().max(100).default(100),
  page: z.coerce.number().int().positive().default(1),
  debug: z.enum(['1', '0']).optional().transform((val) => val === '1'),
});

export async function GET(request: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = await generalApiRateLimit(request);
  if (rateLimitResponse) {
    return rateLimitResponse;
  }

  // Validate query parameters
  const validationResult = projectsQuerySchema.safeParse({
    per_page: request.nextUrl.searchParams.get('per_page') || '100',
    page: request.nextUrl.searchParams.get('page') || '1',
    debug: request.nextUrl.searchParams.get('debug') || undefined,
  });

  if (!validationResult.success) {
    return NextResponse.json(
      { error: 'Invalid query parameters', details: validationResult.error.errors },
      { status: 400 }
    );
  }

  const { per_page: perPage, page, debug } = validationResult.data;

  const configError = getSupabaseConfigError();
  if (configError) {
    return NextResponse.json(
      {
        projects: [],
        total: 0,
        totalPages: 1,
        error: configError,
        ...(debug && {
          debug: {
            supabaseUrl: getSupabaseUrl() || '(not set)',
            vercel: Boolean(process.env.VERCEL),
          },
        }),
      },
      { status: 502 },
    );
  }

  try {
    const result = await fetchProjectsServer(perPage, page);
    return NextResponse.json(
      debug
        ? {
            ...result,
            debug: { supabaseUrl: getSupabaseUrl() },
          }
        : result,
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch projects from Supabase';
    return NextResponse.json(
      {
        projects: [],
        total: 0,
        totalPages: 1,
        error: message,
        ...(debug && {
          debug: {
            supabaseUrl: getSupabaseUrl(),
            vercel: Boolean(process.env.VERCEL),
          },
        }),
      },
      { status: 502 },
    );
  }
}

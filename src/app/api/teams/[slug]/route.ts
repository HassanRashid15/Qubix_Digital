import { NextRequest, NextResponse } from 'next/server';
import { fetchTeamBySlugServer } from '@/services/teamService.server';
import { getSupabaseConfigError, getSupabaseUrl } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const debug = request.nextUrl.searchParams.get('debug') === '1';

  const configError = getSupabaseConfigError();
  if (configError) {
    return NextResponse.json(
      {
        member: null,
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
    const member = await fetchTeamBySlugServer(slug);
    if (!member) {
      return NextResponse.json(
        {
          member: null,
          error: 'Team member not found',
          ...(debug && {
            debug: {
              supabaseUrl: getSupabaseUrl(),
              slug,
            },
          }),
        },
        { status: 404 },
      );
    }
    return NextResponse.json(
      debug
        ? {
            member,
            debug: { supabaseUrl: getSupabaseUrl(), slug },
          }
        : { member },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch team member from Supabase';
    return NextResponse.json(
      {
        member: null,
        error: message,
        ...(debug && {
          debug: {
            supabaseUrl: getSupabaseUrl(),
            slug,
          },
        }),
      },
      { status: 502 },
    );
  }
}

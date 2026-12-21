import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { fetchJobPositionsServer, fetchJobByIdServer, fetchBenefitsServer, fetchCoreValuesServer } from '@/services/careerService';
import { generalApiRateLimit } from '@/lib/rateLimit';

// Validation schema
const careersQuerySchema = z.object({
  id: z.string().optional().transform((val) => val ? parseInt(val, 10) : undefined),
  type: z.enum(['benefits', 'values']).optional(),
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  // Apply rate limiting
  const rateLimitResponse = await generalApiRateLimit(request);
  if (rateLimitResponse) {
    return rateLimitResponse;
  }
  
  // Validate query parameters
  const validationResult = careersQuerySchema.safeParse({
    id: searchParams.get('id') || undefined,
    type: searchParams.get('type') || undefined,
  });

  if (!validationResult.success) {
    return NextResponse.json(
      { error: 'Invalid query parameters', details: validationResult.error.errors },
      { status: 400 }
    );
  }

  const { id, type } = validationResult.data;

  try {
    if (type === 'benefits') {
      // Fetch benefits
      const benefits = await fetchBenefitsServer();
      return NextResponse.json(benefits);
    }

    if (type === 'values') {
      // Fetch core values
      const values = await fetchCoreValuesServer();
      return NextResponse.json(values);
    }

    if (id) {
      // Fetch a specific job by ID
      const job = await fetchJobByIdServer(id);
      
      if (!job) {
        return NextResponse.json(
          { error: 'Job position not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(job);
    } else {
      // Fetch all job positions
      const jobs = await fetchJobPositionsServer();
      return NextResponse.json(jobs);
    }
  } catch (error) {
    console.error('Error fetching careers data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch careers data' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { fetchServicesServer, fetchServiceBySlugServer } from '@/services/serviceService';
import { generalApiRateLimit } from '@/lib/rateLimit';

// Validation schema
const servicesQuerySchema = z.object({
  slug: z.string().optional(),
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  // Apply rate limiting
  const rateLimitResponse = await generalApiRateLimit(request);
  if (rateLimitResponse) {
    return rateLimitResponse;
  }
  
  // Validate query parameters
  const validationResult = servicesQuerySchema.safeParse({
    slug: searchParams.get('slug') || undefined,
  });

  if (!validationResult.success) {
    return NextResponse.json(
      { error: 'Invalid query parameters', details: validationResult.error.errors },
      { status: 400 }
    );
  }

  const { slug } = validationResult.data;

  try {
    if (slug) {
      // Fetch a specific service by slug
      const service = await fetchServiceBySlugServer(slug);
      
      if (!service) {
        return NextResponse.json(
          { error: 'Service not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(service);
    } else {
      // Fetch all services
      const services = await fetchServicesServer();
      return NextResponse.json(services);
    }
  } catch (error) {
    console.error('Error fetching services:', error);
    return NextResponse.json(
      { error: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}

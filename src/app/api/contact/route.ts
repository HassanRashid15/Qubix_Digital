import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { supabase } from '@/lib/supabase/client';
import { contactFormRateLimit } from '@/lib/rateLimit';

// Validation schema
const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
  company: z.string().trim().max(100, 'Company name must be less than 100 characters').optional(),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().trim().min(1, 'Message is required').max(2000, 'Message must be less than 2000 characters'),
});

export async function POST(request: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = await contactFormRateLimit(request);
  if (rateLimitResponse) {
    return rateLimitResponse;
  }

  try {
    const body = await request.json();

    // Validate request body
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { name, email, company, service, message } = validationResult.data;

    // Check if Supabase is configured
    if (!supabase) {
      console.warn('Supabase not configured, logging contact submission only');
      console.log('Contact form submission:', {
        name,
        email,
        company,
        service,
        message,
        timestamp: new Date().toISOString(),
      });
      return NextResponse.json(
        { message: 'Message sent successfully' },
        { status: 200 }
      );
    }

    // Insert contact submission into Supabase
    const { error: insertError } = await supabase
      .from('contact_submissions')
      .insert({
        name,
        email,
        company: company || null,
        service,
        message,
        status: 'new',
      });

    if (insertError) {
      throw insertError;
    }

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

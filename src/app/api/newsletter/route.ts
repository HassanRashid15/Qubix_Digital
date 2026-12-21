import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { supabase } from '@/lib/supabase/client';
import { newsletterRateLimit } from '@/lib/rateLimit';

// Validation schema
const newsletterSchema = z.object({
  email: z.string().trim().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
});

export async function POST(request: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = await newsletterRateLimit(request);
  if (rateLimitResponse) {
    return rateLimitResponse;
  }

  try {
    const body = await request.json();

    // Validate request body
    const validationResult = newsletterSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { email } = validationResult.data;

    // Check if Supabase is configured
    if (!supabase) {
      console.warn('Supabase not configured, logging subscription only');
      console.log('Newsletter subscription:', {
        email,
        timestamp: new Date().toISOString(),
      });
      return NextResponse.json(
        { message: 'Successfully subscribed to newsletter' },
        { status: 200 }
      );
    }

    // Check if email already exists
    const { data: existingSubscription } = await supabase
      .from('newsletter_subscriptions')
      .select('id, status')
      .eq('email', email)
      .single();

    if (existingSubscription) {
      if (existingSubscription.status === 'unsubscribed') {
        // Reactivate subscription
        const { error: updateError } = await supabase
          .from('newsletter_subscriptions')
          .update({ status: 'active', subscribed_at: new Date().toISOString() })
          .eq('email', email);

        if (updateError) throw updateError;
      } else {
        // Already subscribed
        return NextResponse.json(
          { message: 'Email already subscribed to newsletter' },
          { status: 200 }
        );
      }
    } else {
      // Insert new subscription
      const { error: insertError } = await supabase
        .from('newsletter_subscriptions')
        .insert({
          email,
          status: 'active',
          subscribed_at: new Date().toISOString(),
        });

      if (insertError) {
        // Handle unique constraint violation
        if (insertError.code === '23505') {
          return NextResponse.json(
            { message: 'Email already subscribed to newsletter' },
            { status: 200 }
          );
        }
        throw insertError;
      }
    }

    return NextResponse.json(
      { message: 'Successfully subscribed to newsletter' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing newsletter subscription:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again later.' },
      { status: 500 }
    );
  }
}

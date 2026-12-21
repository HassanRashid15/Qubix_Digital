import { NextRequest, NextResponse } from 'next/server';

interface RateLimitStore {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitStore>();

export interface RateLimitOptions {
  limit?: number;
  windowMs?: number;
  identifier?: (request: NextRequest) => string;
}

export function rateLimit(options: RateLimitOptions = {}) {
  const {
    limit = 100, // 100 requests per window
    windowMs = 15 * 60 * 1000, // 15 minutes
    identifier = defaultIdentifier,
  } = options;

  return async (request: NextRequest): Promise<NextResponse | null> => {
    const key = identifier(request);
    const now = Date.now();

    // Clean up expired entries
    if (rateLimitStore.size > 10000) {
      for (const [k, v] of rateLimitStore.entries()) {
        if (v.resetTime < now) {
          rateLimitStore.delete(k);
        }
      }
    }

    const record = rateLimitStore.get(key);

    if (!record || record.resetTime < now) {
      // Create new record or reset expired one
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + windowMs,
      });
      return null; // Allow request
    }

    if (record.count >= limit) {
      // Rate limit exceeded
      const resetTime = record.resetTime;
      const retryAfter = Math.ceil((resetTime - now) / 1000);

      return NextResponse.json(
        {
          error: 'Too many requests',
          message: `Rate limit exceeded. Please try again in ${retryAfter} seconds.`,
          retryAfter,
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': new Date(resetTime).toISOString(),
            'Retry-After': retryAfter.toString(),
          },
        }
      );
    }

    // Increment count
    record.count++;
    rateLimitStore.set(key, record);

    // Add rate limit headers to the request (we'll need to handle this in the route)
    return null;
  };
}

function defaultIdentifier(request: NextRequest): string {
  // Use IP address from various headers (common in production)
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const ip = forwarded?.split(',')[0] || realIp || 'unknown';
  
  // Add user agent to make it more specific
  const userAgent = request.headers.get('user-agent') || 'unknown';
  
  return `${ip}:${userAgent}`;
}

// Specific rate limiters for different endpoints
export const contactFormRateLimit = rateLimit({
  limit: 5,
  windowMs: 60 * 60 * 1000, // 5 requests per hour
});

export const newsletterRateLimit = rateLimit({
  limit: 3,
  windowMs: 60 * 60 * 1000, // 3 subscriptions per hour
});

export const generalApiRateLimit = rateLimit({
  limit: 100,
  windowMs: 15 * 60 * 1000, // 100 requests per 15 minutes
});

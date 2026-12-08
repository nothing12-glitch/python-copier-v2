/** Rate limiting middleware */

import { createMiddleware } from 'hono/factory';
import type { Env } from '../types';

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  keyPrefix?: string;
}

const defaultConfig: RateLimitConfig = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 100,
  keyPrefix: 'ratelimit',
};

export function rateLimiter(config: Partial<RateLimitConfig> = {}) {
  const { windowMs, maxRequests, keyPrefix } = { ...defaultConfig, ...config };

  return createMiddleware<{ Bindings: Env }>(async (c, next) => {
    const ip = c.req.header('CF-Connecting-IP') || c.req.header('X-Forwarded-For') || 'unknown';
    const key = `${keyPrefix}:${ip}:${c.req.path}`;

    const now = Date.now();
    const windowStart = now - windowMs;

    // Get current requests from KV
    const data = await c.env.CACHE.get(key, 'json') as { count: number; resetAt: number } | null;

    if (data && data.resetAt > now) {
      if (data.count >= maxRequests) {
        const retryAfter = Math.ceil((data.resetAt - now) / 1000);
        return c.json(
          { error: 'Too many requests', code: 'RATE_LIMITED', retryAfter },
          429,
          {
            'X-RateLimit-Limit': maxRequests.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': Math.ceil(data.resetAt / 1000).toString(),
            'Retry-After': retryAfter.toString(),
          }
        );
      }
      data.count++;
      await c.env.CACHE.put(key, JSON.stringify(data), { expirationTtl: Math.ceil(windowMs / 1000) });
    } else {
      await c.env.CACHE.put(key, JSON.stringify({ count: 1, resetAt: now + windowMs }), { expirationTtl: Math.ceil(windowMs / 1000) });
    }

    // Add rate limit headers
    const remaining = Math.max(0, maxRequests - (data?.count || 0));
    c.header('X-RateLimit-Limit', maxRequests.toString());
    c.header('X-RateLimit-Remaining', remaining.toString());
    c.header('X-RateLimit-Reset', Math.ceil((now + windowMs) / 1000).toString());

    await next();
  });
}

// Stricter rate limiter for auth endpoints
export const authRateLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 10,
  keyPrefix: 'ratelimit:auth',
});

// Stricter rate limiter for code execution
export const executionRateLimiter = rateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 30,
  keyPrefix: 'ratelimit:exec',
});
/** Error handler middleware */

import type { Env } from '../types';
import type { ErrorHandler } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';

interface ApiError extends Error {
  status?: number;
  code?: string;
  errors?: unknown;
}

export const errorHandler: ErrorHandler<{ Bindings: Env }> = (err, c) => {
  console.error('API Error:', err);

  const apiErr = err as ApiError;

  // Zod validation errors
  if (apiErr.name === 'ZodError') {
    return c.json(
      {
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: apiErr.errors,
      },
      400
    );
  }

  // D1 errors
  if (apiErr.message?.includes('UNIQUE constraint failed')) {
    return c.json(
      { error: 'Resource already exists', code: 'DUPLICATE' },
      409
    );
  }

  if (apiErr.message?.includes('FOREIGN KEY constraint failed')) {
    return c.json(
      { error: 'Referenced resource not found', code: 'NOT_FOUND' },
      404
    );
  }

  // JWT errors
  if (apiErr.name === 'JwtError' || apiErr.message?.includes('jwt')) {
    return c.json(
      { error: 'Invalid token', code: 'INVALID_TOKEN' },
      401
    );
  }

  // Generic error
  const status = apiErr.status || 500;
  const message = status === 500 ? 'Internal server error' : apiErr.message;

  return c.json(
    { error: message, code: apiErr.code || 'INTERNAL_ERROR' },
    status as ContentfulStatusCode
  );
};

// Async error wrapper for route handlers - preserves context type
export function asyncHandler<T extends (c: any, ...args: unknown[]) => Promise<unknown>>(fn: T): T {
  return (async (c: any, ...args: unknown[]) => {
    try {
      return await fn(c, ...args);
    } catch (err) {
      // Re-throw to be caught by errorHandler
      throw err;
    }
  }) as T;
}
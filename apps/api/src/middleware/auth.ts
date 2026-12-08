/** Authentication middleware */

import { createMiddleware } from 'hono/factory';
import { verify } from 'hono/jwt';
import { getCookie } from 'hono/cookie';
import type { Env, Session, User } from '../types';

type AuthVariables = {
  user: User;
  session: Session;
};

export const authMiddleware = createMiddleware<{ Bindings: Env; Variables: AuthVariables }>(async (c, next) => {
  const sessionId = getCookie(c, 'session_id');

  if (!sessionId) {
    return c.json({ error: 'Unauthorized', code: 'NO_SESSION' }, 401);
  }

  try {
    // Verify JWT session
    const payload = await verify(sessionId, c.env.SESSION_SECRET, 'HS256');

    if (!payload || typeof payload !== 'object' || !('sub' in payload)) {
      return c.json({ error: 'Invalid session', code: 'INVALID_SESSION' }, 401);
    }

    // Check session in KV
    const sessionData = await c.env.SESSIONS.get(`session:${sessionId}`, 'json') as Session | null;

    if (!sessionData || sessionData.expires_at < Date.now()) {
      return c.json({ error: 'Session expired', code: 'SESSION_EXPIRED' }, 401);
    }

    // Get user from DB
    const user = await c.env.DB.prepare(
      'SELECT * FROM users WHERE id = ?'
    ).bind(payload.sub as string).first<User>();

    if (!user) {
      return c.json({ error: 'User not found', code: 'USER_NOT_FOUND' }, 401);
    }

    // Set user in context
    c.set('user', user);
    c.set('session', sessionData);

    await next();
  } catch (err) {
    console.error('Auth error:', err);
    return c.json({ error: 'Authentication failed', code: 'AUTH_FAILED' }, 401);
  }
});

// Optional auth - doesn't fail if no session
export const optionalAuthMiddleware = createMiddleware<{ Bindings: Env; Variables: AuthVariables }>(async (c, next) => {
  const sessionId = getCookie(c, 'session_id');

  if (!sessionId) {
    await next();
    return;
  }

  try {
    const payload = await verify(sessionId, c.env.SESSION_SECRET, 'HS256');

    if (payload && typeof payload === 'object' && 'sub' in payload) {
      const sessionData = await c.env.SESSIONS.get(`session:${sessionId}`, 'json') as Session | null;

      if (sessionData && sessionData.expires_at > Date.now()) {
        const user = await c.env.DB.prepare(
          'SELECT * FROM users WHERE id = ?'
        ).bind(payload.sub as string).first<User>();

        if (user) {
          c.set('user', user);
          c.set('session', sessionData);
        }
      }
    }
  } catch {
    // Ignore errors for optional auth
  }

  await next();
});
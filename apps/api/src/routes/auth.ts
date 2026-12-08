/** Auth routes */

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { sign } from 'hono/jwt';
import { setCookie, deleteCookie, getCookie } from 'hono/cookie';
import { asyncHandler } from '../middleware/error-handler';
import { authRateLimiter } from '../middleware/rate-limiter';
import type { Env, User, Session } from '../types';
import type { ApiContext } from '../context';

export function registerAuthRoutes(router: Hono<ApiContext>) {
  // Login with handle/password (local)
  const loginSchema = z.object({
    handle: z.string().min(2).max(32),
    password: z.string().min(4).max(128),
  });

  router.post('/login', authRateLimiter, zValidator('json', loginSchema), asyncHandler(async (c) => {
    const { handle, password } = c.req.valid('json');

    // Hash password for comparison (in real app, use bcrypt/argon2)
    const passwordHash = await hashPassword(password);

    const user = await c.env.DB.prepare(
      'SELECT * FROM users WHERE handle = ? AND password_hash = ?'
    ).bind(handle, passwordHash).first() as User | null;

    if (!user) {
      return c.json({ error: 'Invalid credentials', code: 'INVALID_CREDENTIALS' }, 401);
    }

    return createSession(c, user);
  }));

  // GitHub OAuth start
  router.get('/github/start', asyncHandler(async (c) => {
    const returnUrl = c.req.query('return') || '/';
    const state = crypto.randomUUID();

    // Store state in KV with return URL
    await c.env.SESSIONS.put(`oauth:state:${state}`, returnUrl, { expirationTtl: 600 });

    const githubAuthUrl = new URL('https://github.com/login/oauth/authorize');
    githubAuthUrl.searchParams.set('client_id', c.env.GH_CLIENT_ID);
    githubAuthUrl.searchParams.set('redirect_uri', `${new URL(c.req.url).origin}/api/auth/github/callback`);
    githubAuthUrl.searchParams.set('scope', 'read:user user:email');
    githubAuthUrl.searchParams.set('state', state);

    return c.redirect(githubAuthUrl.toString());
  }));

  // GitHub OAuth callback
  router.get('/github/callback', asyncHandler(async (c) => {
    const code = c.req.query('code');
    const state = c.req.query('state');
    const error = c.req.query('error');

    if (error) {
      return c.redirect(`/?auth_error=${encodeURIComponent(error)}`);
    }

    if (!code || !state) {
      return c.json({ error: 'Missing code or state', code: 'MISSING_PARAMS' }, 400);
    }

    // Verify state
    const returnUrl = await c.env.SESSIONS.get(`oauth:state:${state}`);
    await c.env.SESSIONS.delete(`oauth:state:${state}`);

    if (!returnUrl) {
      return c.json({ error: 'Invalid state', code: 'INVALID_STATE' }, 400);
    }

    // Exchange code for token
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: c.env.GH_CLIENT_ID,
        client_secret: c.env.GH_CLIENT_SECRET,
        code,
      }),
    });

    const tokenData = await tokenResponse.json() as { error?: string; error_description?: string; access_token?: string };

    if (tokenData.error) {
      return c.redirect(`/?auth_error=${encodeURIComponent(tokenData.error_description || tokenData.error)}`);
    }

    // Get user info
    const userResponse = await fetch('https://api.github.com/user', {
      headers: { 'Authorization': `Bearer ${tokenData.access_token}`, 'Accept': 'application/json' },
    });
    const ghUser = await userResponse.json() as { id: number; login: string; name?: string; avatar_url: string; email?: string };

    // Get email
    const emailsResponse = await fetch('https://api.github.com/user/emails', {
      headers: { 'Authorization': `Bearer ${tokenData.access_token}`, 'Accept': 'application/json' },
    });
    const emails = await emailsResponse.json() as Array<{ email: string; primary: boolean; verified: boolean }>;
    const primaryEmail = emails.find((e) => e.primary && e.verified)?.email || ghUser.email;

    // Find or create user
    let user = await c.env.DB.prepare(
      'SELECT * FROM users WHERE github_id = ?'
    ).bind(ghUser.id).first() as User | null;

    if (!user) {
      // Check if email exists
      if (primaryEmail) {
        user = await c.env.DB.prepare(
          'SELECT * FROM users WHERE email = ?'
        ).bind(primaryEmail).first() as User | null;
      }

      if (user) {
        // Link GitHub account
        await c.env.DB.prepare(
          'UPDATE users SET github_id = ?, avatar_url = ?, updated_at = ? WHERE id = ?'
        ).bind(ghUser.id, ghUser.avatar_url, Date.now(), user.id).run();
      } else {
        // Create new user
        const handle = await generateUniqueHandle(c.env.DB, ghUser.login);
        const result = await c.env.DB.prepare(
          `INSERT INTO users (handle, display_name, email, github_id, avatar_url, background_url, is_cloud, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`
        ).bind(handle, ghUser.name || ghUser.login, primaryEmail || '', ghUser.id, ghUser.avatar_url, '', Date.now(), Date.now()).run();

        user = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(result.meta.last_row_id).first() as User | null;
      }
    }

    return createSession(c, user!, returnUrl);
  }));

  // Logout
  router.post('/logout', asyncHandler(async (c) => {
    const sessionId = getCookie(c, 'session_id');
    if (sessionId) {
      await c.env.SESSIONS.delete(`session:${sessionId}`);
      deleteCookie(c, 'session_id', { path: '/', httpOnly: true, secure: true, sameSite: 'Lax' });
    }
    return c.json({ success: true });
  }));

  // Get current session
  router.get('/me', asyncHandler(async (c) => {
    const sessionId = getCookie(c, 'session_id');
    if (!sessionId) return c.json({ user: null });

    const sessionData = await c.env.SESSIONS.get(`session:${sessionId}`, 'json') as Session | null;
    if (!sessionData || sessionData.expires_at < Date.now()) {
      deleteCookie(c, 'session_id');
      return c.json({ user: null });
    }

    const user = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(sessionData.user_id).first() as User | null;
    return c.json({ user: user || null });
  }));
}

async function createSession(c: any, user: User, redirectUrl = '/'): Promise<Response> {
  const sessionId = crypto.randomUUID();
  const expiresAt = Date.now() + 30 * 24 * 60 * 60 * 1000; // 30 days

  const session: Session = {
    id: sessionId,
    user_id: user.id,
    handle: user.handle,
    created_at: Date.now(),
    expires_at: expiresAt,
  };

  await c.env.SESSIONS.put(`session:${sessionId}`, JSON.stringify(session), { expirationTtl: 30 * 24 * 60 * 60 });

  const token = await sign({ sub: user.id, handle: user.handle, exp: Math.floor(expiresAt / 1000) }, c.env.SESSION_SECRET, 'HS256');

  setCookie(c, 'session_id', sessionId, {
    path: '/',
    httpOnly: true,
    secure: true,
    sameSite: 'Lax',
    maxAge: 30 * 24 * 60 * 60,
  });

  // Return JSON for API, redirect for OAuth
  if (redirectUrl !== '/') {
    return c.redirect(`${redirectUrl}?gh=ok#profile`);
  }

  return c.json({ user, token });
}

async function hashPassword(password: string): Promise<string> {
  // In production, use bcrypt or argon2
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'salt'); // Add proper salt
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function generateUniqueHandle(db: D1Database, base: string): Promise<string> {
  let handle = base.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 20);
  let counter = 1;
  let original = handle;

  while (true) {
    const existing = await db.prepare('SELECT id FROM users WHERE handle = ?').bind(handle).first();
    if (!existing) return handle;
    handle = `${original}${counter}`;
    counter++;
  }
}
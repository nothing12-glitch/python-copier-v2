/** Feedback routes */

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { asyncHandler } from '../middleware/error-handler';
import { optionalAuthMiddleware } from '../middleware/auth';
import type { Env } from '../types';
import type { ApiContext } from '../context';

export function registerFeedbackRoutes(router: Hono<ApiContext>) {
  const feedbackSchema = z.object({
    type: z.enum(['bug', 'feature', 'general']),
    message: z.string().min(10).max(5000),
    page: z.string().max(200).optional(),
  });

  router.post('/', zValidator('json', feedbackSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    const { type, message, page } = c.req.valid('json');

    const id = crypto.randomUUID();
    const now = Date.now();

    await c.env.DB.prepare(
      `INSERT INTO feedback (id, user_id, type, message, page, user_agent, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).bind(id, user?.id || null, type, message, page || '', c.req.header('User-Agent') || '', now).run();

    return c.json({ success: true, id });
  }));

  // Get feedback (admin only - would need admin middleware)
  router.get('/', asyncHandler(async (c) => {
    const user = c.get('user');
    // In production, check admin role
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const limit = Math.min(parseInt(c.req.query('limit') || '50'), 100);
    const offset = parseInt(c.req.query('offset') || '0');

    const feedback = await c.env.DB.prepare(
      `SELECT f.*, u.handle, u.display_name
       FROM feedback f
       LEFT JOIN users u ON f.user_id = u.id
       ORDER BY f.created_at DESC
       LIMIT ? OFFSET ?`
    ).bind(limit, offset).all();

    return c.json({ feedback: feedback.results });
  }));
}
/** User routes */

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { asyncHandler } from '../middleware/error-handler';
import type { Env, User } from '../types';
import type { ApiContext } from '../context';

export function registerUserRoutes(router: Hono<ApiContext>) {
  // Get current user profile
  router.get('/', asyncHandler(async (c) => {
    const user = c.get('user') as User;
    return c.json({ user });
  }));

  // Update profile
  const updateProfileSchema = z.object({
    display_name: z.string().min(1).max(64).optional(),
    avatar_url: z.string().url().optional().or(z.literal('')),
    background_url: z.string().url().optional().or(z.literal('')),
  });

  router.patch('/', zValidator('json', updateProfileSchema), asyncHandler(async (c) => {
    const user = c.get('user') as User;
    const data = c.req.valid('json');

    const updates: string[] = [];
    const values: unknown[] = [];

    if (data.display_name) {
      updates.push('display_name = ?');
      values.push(data.display_name);
    }
    if (data.avatar_url !== undefined) {
      updates.push('avatar_url = ?');
      values.push(data.avatar_url || '');
    }
    if (data.background_url !== undefined) {
      updates.push('background_url = ?');
      values.push(data.background_url || '');
    }

    if (updates.length === 0) {
      return c.json({ user });
    }

    updates.push('updated_at = ?');
    values.push(Date.now());
    values.push(user.id);

    await c.env.DB.prepare(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`
    ).bind(...values).run();

    const updated = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first() as User | null;
    return c.json({ user: updated });
  }));

  // Get user stats
  router.get('/stats', asyncHandler(async (c) => {
    const user = c.get('user') as User;

    const [season, tasksCount, gamesCount, achievementsCount] = await Promise.all([
      c.env.DB.prepare('SELECT * FROM season_stats WHERE user_id = ?').bind(user.id).first(),
      c.env.DB.prepare('SELECT COUNT(*) as count FROM task_submissions WHERE user_id = ? AND passed = 1').bind(user.id).first(),
      c.env.DB.prepare('SELECT COUNT(*) as count FROM game_scores WHERE user_id = ?').bind(user.id).first(),
      c.env.DB.prepare('SELECT COUNT(*) as count FROM user_achievements WHERE user_id = ?').bind(user.id).first(),
    ]);

    return c.json({
      stats: {
        xp: season?.xp || 0,
        league: season?.league || 0,
        days_with_bonus: season?.days_with_bonus || 0,
        tasks_completed: tasksCount?.count || 0,
        games_played: gamesCount?.count || 0,
        achievements_unlocked: achievementsCount?.count || 0,
      },
    });
  }));

  // Get user's saved programs
  router.get('/programs', asyncHandler(async (c) => {
    const user = c.get('user') as User;

    const programs = await c.env.DB.prepare(
      'SELECT * FROM user_programs WHERE user_id = ? ORDER BY updated_at DESC'
    ).bind(user.id).all();

    return c.json({ programs: programs.results });
  }));

  const saveProgramSchema = z.object({
    name: z.string().min(1).max(40),
    code: z.string().max(100000),
    id: z.string().optional(), // for updating
  });

  router.post('/programs', zValidator('json', saveProgramSchema), asyncHandler(async (c) => {
    const user = c.get('user') as User;
    const { name, code, id } = c.req.valid('json');

    if (id) {
      // Update existing
      const existing = await c.env.DB.prepare('SELECT * FROM user_programs WHERE id = ? AND user_id = ?').bind(id, user.id).first();
      if (!existing) return c.json({ error: 'Not found' }, 404);

      await c.env.DB.prepare(
        'UPDATE user_programs SET name = ?, code = ?, updated_at = ? WHERE id = ?'
      ).bind(name, code, Date.now(), id).run();

      return c.json({ id });
    } else {
      // Check for duplicate name
      const existing = await c.env.DB.prepare('SELECT id FROM user_programs WHERE user_id = ? AND name = ?').bind(user.id, name).first();
      if (existing) {
        return c.json({ error: 'Name exists', code: 'DUPLICATE_NAME', existingId: existing.id }, 409);
      }

      const result = await c.env.DB.prepare(
        'INSERT INTO user_programs (user_id, name, code, created_at, updated_at) VALUES (?, ?, ?, ?, ?)'
      ).bind(user.id, name, code, Date.now(), Date.now()).run();

      return c.json({ id: result.meta.last_row_id });
    }
  }));

  // Delete user program
  router.delete('/programs/:id', asyncHandler(async (c) => {
    const user = c.get('user') as User;
    const id = c.req.param('id');

    await c.env.DB.prepare('DELETE FROM user_programs WHERE id = ? AND user_id = ?').bind(id, user.id).run();
    return c.json({ success: true });
  }));
}
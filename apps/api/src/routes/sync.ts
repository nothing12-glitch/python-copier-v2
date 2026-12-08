/** Season sync routes */

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { asyncHandler } from '../middleware/error-handler';
import type { Env } from '../types';
import type { ApiContext } from '../context';

export function registerSyncRoutes(router: Hono<ApiContext>) {
  const syncSchema = z.object({
    month: z.string().regex(/^\d{4}-\d{2}$/), // YYYY-MM
    xp: z.number().int().min(0),
    league: z.number().int().min(0).max(7),
    days_with_bonus: z.number().int().min(0).max(31),
  });

  router.post('/', zValidator('json', syncSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    const { month, xp, league, days_with_bonus } = c.req.valid('json');

    const existing = await c.env.DB.prepare(
      'SELECT * FROM season_stats WHERE user_id = ? AND month = ?'
    ).bind(user.id, month).first();

    const now = Date.now();

    if (existing) {
      // Only update if new values are higher
      if (xp > existing.xp || league > existing.league || days_with_bonus > existing.days_with_bonus) {
        await c.env.DB.prepare(
          'UPDATE season_stats SET xp = ?, league = ?, days_with_bonus = ?, updated_at = ? WHERE user_id = ? AND month = ?'
        ).bind(Math.max(xp, existing.xp), Math.max(league, existing.league), Math.max(days_with_bonus, existing.days_with_bonus), now, user.id, month).run();
      }
    } else {
      await c.env.DB.prepare(
        'INSERT INTO season_stats (user_id, month, xp, league, days_with_bonus, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
      ).bind(user.id, month, xp, league, days_with_bonus, now, now).run();
    }

    return c.json({ success: true });
  }));

  // Get season stats for current month
  router.get('/', asyncHandler(async (c) => {
    const user = c.get('user');
    const month = c.req.query('month') || new Date().toISOString().slice(0, 7);

    const stats = await c.env.DB.prepare(
      'SELECT * FROM season_stats WHERE user_id = ? AND month = ?'
    ).bind(user.id, month).first();

    return c.json({
      month,
      xp: stats?.xp || 0,
      league: stats?.league || 0,
      days_with_bonus: stats?.days_with_bonus || 0,
    });
  }));

  // Get leaderboard
  router.get('/leaderboard', asyncHandler(async (c) => {
    const month = c.req.query('month') || new Date().toISOString().slice(0, 7);
    const league = c.req.query('league') ? parseInt(c.req.query('league')!) : undefined;
    const limit = Math.min(parseInt(c.req.query('limit') || '50'), 100);
    const offset = parseInt(c.req.query('offset') || '0');

    let query = `
      SELECT s.*, u.handle, u.display_name, u.avatar_url
      FROM season_stats s
      JOIN users u ON s.user_id = u.id
      WHERE s.month = ?
    `;
    const params: unknown[] = [month];

    if (league !== undefined) {
      query += ' AND s.league = ?';
      params.push(league);
    }

    query += ' ORDER BY s.xp DESC, s.updated_at ASC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const results = await c.env.DB.prepare(query).bind(...params).all();

    // Get user's rank
    let userRank: number | null = null;
    if (c.get('user')) {
      const user = c.get('user');
      const rankResult = await c.env.DB.prepare(`
        SELECT COUNT(*) + 1 as rank
        FROM season_stats s
        WHERE s.month = ? AND (s.xp > (SELECT xp FROM season_stats WHERE user_id = ? AND month = ?)
          OR (s.xp = (SELECT xp FROM season_stats WHERE user_id = ? AND month = ?) AND s.updated_at < (SELECT updated_at FROM season_stats WHERE user_id = ? AND month = ?)))
      `).bind(month, user.id, month, user.id, month, user.id, month).first();
      userRank = rankResult?.rank || null;
    }

    return c.json({
      month,
      leaderboard: results.results,
      user_rank: userRank,
      pagination: { limit, offset },
    });
  }));

  // Claim daily bonus
  router.post('/daily', asyncHandler(async (c) => {
    const user = c.get('user');
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const month = today.slice(0, 7);

    // Check if already claimed today
    const claimed = await c.env.DB.prepare(
      'SELECT 1 FROM daily_claims WHERE user_id = ? AND date = ?'
    ).bind(user.id, today).first();

    if (claimed) {
      return c.json({ error: 'Already claimed', code: 'ALREADY_CLAIMED' }, 400);
    }

    // Calculate bonus
    const streak = await c.env.DB.prepare(
      'SELECT COUNT(*) as count FROM daily_claims WHERE user_id = ?'
    ).bind(user.id).first();

    const baseXP = 10;
    const streakBonus = Math.min(Math.floor((streak?.count || 0) / 7) * 5, 50);
    const totalXP = baseXP + streakBonus;

    // Record claim
    await c.env.DB.prepare(
      'INSERT INTO daily_claims (user_id, date, xp_earned) VALUES (?, ?, ?)'
    ).bind(user.id, today, totalXP).run();

    // Update season stats
    await c.env.DB.prepare(
      `INSERT INTO season_stats (user_id, month, xp, league, days_with_bonus, created_at, updated_at)
       VALUES (?, ?, ?, 0, 1, ?, ?)
       ON CONFLICT(user_id, month) DO UPDATE SET
         xp = xp + ?,
         days_with_bonus = days_with_bonus + 1,
         updated_at = ?`
    ).bind(user.id, month, totalXP, Date.now(), Date.now(), totalXP, Date.now()).run();

    return c.json({ xp: totalXP, streak: (streak?.count || 0) + 1 });
  }));
}
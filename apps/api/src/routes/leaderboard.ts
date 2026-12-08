/** Leaderboard routes */

import { Hono } from 'hono';
import { asyncHandler } from '../middleware/error-handler';
import { optionalAuthMiddleware } from '../middleware/auth';
import type { Env } from '../types';
import type { ApiContext } from '../context';

export function registerLeaderboardRoutes(router: Hono<ApiContext>) {
  // Global leaderboard
  router.get('/', optionalAuthMiddleware, asyncHandler(async (c) => {
    const user = c.get('user');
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

    let userRank: number | null = null;
    if (user) {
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
      league,
      leaderboard: results.results,
      user_rank: userRank,
      pagination: { limit, offset },
    });
  }));

  // Leagues info
  router.get('/leagues', asyncHandler(async (c) => {
    const leagues = [
      { id: 0, name: 'Новачок', minXP: 0, color: '#9ca3af', icon: '🥉' },
      { id: 1, name: 'Початківець', minXP: 100, color: '#6b7280', icon: '🥈' },
      { id: 2, name: 'Любитель', minXP: 500, color: '#f59e0b', icon: '🥈' },
      { id: 3, name: 'Профі', minXP: 1500, color: '#ef4444', icon: '🥇' },
      { id: 4, name: 'Експерт', minXP: 3000, color: '#8b5cf6', icon: '💎' },
      { id: 5, name: 'Маєстро', minXP: 6000, color: '#ec4899', icon: '💎' },
      { id: 6, name: 'Гроссмейстер', minXP: 10000, color: '#f97316', icon: '👑' },
      { id: 7, name: 'Легенда', minXP: 20000, color: '#fbbf24', icon: '🏆' },
    ];

    return c.json({ leagues });
  }));
}
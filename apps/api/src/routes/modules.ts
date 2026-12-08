/** Modules routes */

import { Hono } from 'hono';
import { asyncHandler } from '../middleware/error-handler';
import { optionalAuthMiddleware } from '../middleware/auth';
import type { Env } from '../types';
import type { ApiContext } from '../context';

export function registerModulesRoutes(router: Hono<ApiContext>) {
  // Get all modules
  router.get('/', optionalAuthMiddleware, asyncHandler(async (c) => {
    const user = c.get('user');
    const category = c.req.query('category');
    const search = c.req.query('search');
    const installed = c.req.query('installed') === 'true';

    let query = 'SELECT * FROM modules WHERE 1=1';
    const params: unknown[] = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY downloads DESC, name ASC';

    const modules = await c.env.DB.prepare(query).bind(...params).all();

    let userInstalled: Set<string> = new Set();
    if (user) {
      const installedModules = await c.env.DB.prepare(
        'SELECT module_name FROM user_modules WHERE user_id = ?'
      ).bind(user.id).all() as { results: { module_name: string }[] };
      userInstalled = new Set(installedModules.results.map(r => r.module_name));
    }

    const enriched = modules.results.map((m: any) => ({
      ...m,
      installed: userInstalled.has(m.name),
      dependencies: JSON.parse(m.dependencies),
    }));

    if (installed) {
      return c.json({ modules: enriched.filter((m: any) => m.installed) });
    }

    return c.json({ modules: enriched });
  }));

  // Get single module
  router.get('/:name', optionalAuthMiddleware, asyncHandler(async (c) => {
    const name = c.req.param('name');
    const user = c.get('user');

    const module = await c.env.DB.prepare('SELECT * FROM modules WHERE name = ?').bind(name).first();

    if (!module) {
      return c.json({ error: 'Module not found', code: 'NOT_FOUND' }, 404);
    }

    let installed = false;
    if (user) {
      const im = await c.env.DB.prepare('SELECT 1 FROM user_modules WHERE user_id = ? AND module_name = ?').bind(user.id, name).first();
      installed = !!im;
    }

    return c.json({
      module: {
        ...module,
        installed,
        dependencies: JSON.parse(module.dependencies),
      },
    });
  }));

  // Get module categories
  router.get('/categories/list', asyncHandler(async (c) => {
    const categories = await c.env.DB.prepare(
      'SELECT DISTINCT category, COUNT(*) as count FROM modules GROUP BY category ORDER BY count DESC'
    ).all();

    return c.json({ categories: categories.results });
  }));
}
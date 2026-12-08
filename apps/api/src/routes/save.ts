/** Save/Sync routes */

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { asyncHandler } from '../middleware/error-handler';
import type { Env, SaveData } from '../types';
import type { ApiContext } from '../context';

export function registerSaveRoutes(router: Hono<ApiContext>) {
  const saveSchema = z.object({
    version: z.number().int().positive(),
    data: z.string(),
    device_id: z.string(),
  });

  // Save user data (cloud backup)
  router.post('/', zValidator('json', saveSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    const { version, data, device_id } = c.req.valid('json');

    const existing = await c.env.DB.prepare(
      'SELECT * FROM user_saves WHERE user_id = ?'
    ).bind(user.id).first() as SaveData | null;

    const now = Date.now();

    if (existing) {
      // Conflict resolution: newer data wins
      if (existing.updated_at > now - 1000) { // Allow small clock skew
        return c.json({
          error: 'Conflict',
          code: 'CONFLICT',
          server_data: existing.data,
          server_updated: existing.updated_at,
        }, 409);
      }

      await c.env.DB.prepare(
        'UPDATE user_saves SET version = ?, data = ?, updated_at = ?, device_id = ? WHERE user_id = ?'
      ).bind(version, data, now, device_id, user.id).run();
    } else {
      await c.env.DB.prepare(
        'INSERT INTO user_saves (user_id, version, data, updated_at, device_id) VALUES (?, ?, ?, ?, ?)'
      ).bind(user.id, version, data, now, device_id).run();
    }

    return c.json({ success: true, updated_at: now });
  }));

  // Get user save data
  router.get('/', asyncHandler(async (c) => {
    const user = c.get('user');

    const save = await c.env.DB.prepare(
      'SELECT * FROM user_saves WHERE user_id = ?'
    ).bind(user.id).first() as SaveData | null;

    if (!save) {
      return c.json({ data: null, version: 0 });
    }

    return c.json({ data: save.data, version: save.version, updated_at: save.updated_at });
  }));

  // Adopt cloud save (merge local with cloud)
  const adoptSchema = z.object({
    local_version: z.number().int().positive(),
    local_data: z.string(),
    device_id: z.string(),
  });

  router.post('/adopt', zValidator('json', adoptSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    const { local_version, local_data, device_id } = c.req.valid('json');

    const cloud = await c.env.DB.prepare(
      'SELECT * FROM user_saves WHERE user_id = ?'
    ).bind(user.id).first() as SaveData | null;

    if (!cloud) {
      // No cloud save, just save local as cloud
      await c.env.DB.prepare(
        'INSERT INTO user_saves (user_id, version, data, updated_at, device_id) VALUES (?, ?, ?, ?, ?)'
      ).bind(user.id, local_version, local_data, Date.now(), device_id).run();
      return c.json({ success: true, adopted: false });
    }

    // Compare versions - higher version wins
    if (cloud.version >= local_version) {
      return c.json({
        success: true,
        adopted: true,
        cloud_version: cloud.version,
        cloud_data: cloud.data,
        cloud_updated: cloud.updated_at,
      });
    } else {
      // Local is newer, update cloud
      await c.env.DB.prepare(
        'UPDATE user_saves SET version = ?, data = ?, updated_at = ?, device_id = ? WHERE user_id = ?'
      ).bind(local_version, local_data, Date.now(), device_id, user.id).run();
      return c.json({ success: true, adopted: false });
    }
  }));
}
/** Collaboration routes */

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { asyncHandler } from '../middleware/error-handler';
import type { Env, CollabRoom, CollabParticipant } from '../types';
import type { ApiContext } from '../context';

export function registerCollabRoutes(router: Hono<ApiContext>) {
  // Create room
  const createRoomSchema = z.object({
    name: z.string().min(1).max(100),
    type: z.enum(['editor', 'turtle', 'course']),
  });

  router.post('/rooms', zValidator('json', createRoomSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    const { name, type } = c.req.valid('json');

    const id = crypto.randomUUID();
    const now = Date.now();

    await c.env.DB.prepare(
      `INSERT INTO collab_rooms (id, owner_handle, name, type, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(id, user.handle, name, type, now, now).run();

    // Add owner as participant
    await c.env.DB.prepare(
      `INSERT INTO collab_participants (room_id, handle, color, joined_at)
       VALUES (?, ?, ?, ?)`
    ).bind(id, user.handle, '#7c3aed', now).run();

    return c.json({ room: { id, name, type, owner_handle: user.handle, created_at: now } });
  }));

  // Get room
  router.get('/rooms/:id', asyncHandler(async (c) => {
    const id = c.req.param('id');

    const room = await c.env.DB.prepare('SELECT * FROM collab_rooms WHERE id = ?').bind(id).first() as CollabRoom | null;

    if (!room) {
      return c.json({ error: 'Room not found', code: 'NOT_FOUND' }, 404);
    }

    const participants = await c.env.DB.prepare(
      'SELECT * FROM collab_participants WHERE room_id = ?'
    ).bind(id).all() as { results: CollabParticipant[] };

    return c.json({ room, participants: participants.results });
  }));

  // Join room
  router.post('/rooms/:id/join', asyncHandler(async (c) => {
    const user = c.get('user');
    const id = c.req.param('id');

    const room = await c.env.DB.prepare('SELECT * FROM collab_rooms WHERE id = ?').bind(id).first() as CollabRoom | null;

    if (!room) {
      return c.json({ error: 'Room not found', code: 'NOT_FOUND' }, 404);
    }

    // Check if already participant
    const existing = await c.env.DB.prepare(
      'SELECT 1 FROM collab_participants WHERE room_id = ? AND handle = ?'
    ).bind(id, user.handle).first();

    if (!existing) {
      const colors = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#f97316'];
      const participantCount = await c.env.DB.prepare(
        'SELECT COUNT(*) as count FROM collab_participants WHERE room_id = ?'
      ).bind(id).first();

      const color = colors[(participantCount?.count || 0) % colors.length];

      await c.env.DB.prepare(
        `INSERT INTO collab_participants (room_id, handle, color, joined_at)
         VALUES (?, ?, ?, ?)`
      ).bind(id, user.handle, color, Date.now()).run();
    }

    return c.json({ success: true });
  }));

  // Leave room
  router.post('/rooms/:id/leave', asyncHandler(async (c) => {
    const user = c.get('user');
    const id = c.req.param('id');

    await c.env.DB.prepare('DELETE FROM collab_participants WHERE room_id = ? AND handle = ?').bind(id, user.handle).run();

    // If owner leaves, delete room or transfer ownership
    const room = await c.env.DB.prepare('SELECT owner_handle FROM collab_rooms WHERE id = ?').bind(id).first();
    if (room?.owner_handle === user.handle) {
      const remaining = await c.env.DB.prepare('SELECT handle FROM collab_participants WHERE room_id = ? LIMIT 1').bind(id).first();
      if (remaining) {
        await c.env.DB.prepare('UPDATE collab_rooms SET owner_handle = ? WHERE id = ?').bind(remaining.handle, id).run();
      } else {
        await c.env.DB.prepare('DELETE FROM collab_rooms WHERE id = ?').bind(id).run();
      }
    }

    return c.json({ success: true });
  }));

  // Update room data (Yjs sync)
  const updateRoomSchema = z.object({
    data: z.string(), // base64 encoded Yjs state
  });

  router.patch('/rooms/:id', zValidator('json', updateRoomSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    const id = c.req.param('id');
    const { data } = c.req.valid('json');

    const room = await c.env.DB.prepare('SELECT * FROM collab_rooms WHERE id = ?').bind(id).first() as CollabRoom | null;

    if (!room) {
      return c.json({ error: 'Room not found', code: 'NOT_FOUND' }, 404);
    }

    // Only owner or participants can update
    const isParticipant = await c.env.DB.prepare(
      'SELECT 1 FROM collab_participants WHERE room_id = ? AND handle = ?'
    ).bind(id, user.handle).first();

    if (!isParticipant && room.owner_handle !== user.handle) {
      return c.json({ error: 'Not authorized', code: 'FORBIDDEN' }, 403);
    }

    await c.env.DB.prepare(
      'UPDATE collab_rooms SET data = ?, updated_at = ? WHERE id = ?'
    ).bind(data, Date.now(), id).run();

    return c.json({ success: true });
  }));

  // WebSocket endpoint for real-time collaboration
  router.get('/ws', asyncHandler(async (c) => {
    const upgradeHeader = c.req.header('Upgrade');
    if (!upgradeHeader?.includes('websocket')) {
      return c.text('Expected WebSocket', 400);
    }

    const roomId = c.req.query('room');
    const userHandle = c.get('user')?.handle;

    if (!roomId || !userHandle) {
      return c.text('Missing room or user', 400);
    }

    // Verify room exists and user is participant
    const room = await c.env.DB.prepare('SELECT * FROM collab_rooms WHERE id = ?').bind(roomId).first() as CollabRoom | null;
    const participant = await c.env.DB.prepare(
      'SELECT * FROM collab_participants WHERE room_id = ? AND handle = ?'
    ).bind(roomId, userHandle).first() as CollabParticipant | null;

    if (!room || !participant) {
      return c.text('Not authorized', 403);
    }

    // Use Durable Object for WebSocket handling
    const doId = c.env.COLLAB_ROOM.idFromName(roomId);
    const stub = c.env.COLLAB_ROOM.get(doId);

    const [client, server] = Object.values(new WebSocketPair());

    // Forward the WebSocket to the Durable Object
    await stub.fetch('https://do/connect', {
      method: 'POST',
      body: JSON.stringify({ handle: userHandle, color: participant.color }),
      headers: { 'Content-Type': 'application/json' },
    });

    server.accept();
    server.send(JSON.stringify({ type: 'init', room: roomId, user: userHandle }));

    return new Response(null, { status: 101, webSocket: client });
  }));

  // List user's rooms
  router.get('/rooms', asyncHandler(async (c) => {
    const user = c.get('user');

    const rooms = await c.env.DB.prepare(`
      SELECT r.*, p.joined_at
      FROM collab_rooms r
      JOIN collab_participants p ON r.id = p.room_id
      WHERE p.handle = ?
      ORDER BY r.updated_at DESC
    `).bind(user.handle).all() as { results: CollabRoom & { joined_at: number }[] };

    return c.json({ rooms: rooms.results });
  }));
}
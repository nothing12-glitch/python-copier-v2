/** Route registration - creates a fully typed router */

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { secureHeaders } from 'hono/secure-headers';

import { registerAuthRoutes } from './auth';
import { registerUserRoutes } from './user';
import { registerSaveRoutes } from './save';
import { registerSyncRoutes } from './sync';
import { registerTasksRoutes } from './tasks';
import { registerLeaderboardRoutes } from './leaderboard';
import { registerFeedbackRoutes } from './feedback';
import { registerModulesRoutes } from './modules';
import { registerCollabRoutes } from './collab';

import { errorHandler } from '../middleware/error-handler';
import { rateLimiter } from '../middleware/rate-limiter';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/auth';

import type { Env } from '../types';
import type { ApiContext, PublicContext } from '../context';

// Create typed routers - all use ApiContext since optionalAuthMiddleware adds user
const publicRouter = new Hono<ApiContext>();
const authedRouter = new Hono<ApiContext>();

// Register routes
registerAuthRoutes(publicRouter);
registerFeedbackRoutes(publicRouter);
registerTasksRoutes(publicRouter);
registerLeaderboardRoutes(publicRouter);
registerModulesRoutes(publicRouter);

registerUserRoutes(authedRouter);
registerSaveRoutes(authedRouter);
registerSyncRoutes(authedRouter);
registerCollabRoutes(authedRouter);

// Main app
export function createApp() {
  const app = new Hono<{ Bindings: Env }>();

  // Global middleware
  app.use('*', logger());
  app.use('*', secureHeaders());
  app.use('*', cors({
    origin: (origin, c) => {
      const allowed = c.env.ALLOWED_ORIGIN?.split(',') || [];
      return allowed.includes(origin) ? origin : allowed[0];
    },
    credentials: true,
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'Cookie'],
    exposeHeaders: ['Set-Cookie'],
    maxAge: 86400,
  }));

  // Rate limiting
  app.use('/api/*', rateLimiter());

  // Health check
  app.get('/health', (c) => c.json({ status: 'ok', version: '2.0.0' }));

  // Mount routes
  app.route('/api', publicRouter);
  app.route('/api', authedRouter);

  // Error handling
  app.onError(errorHandler);

  // 404
  app.notFound((c) => c.json({ error: 'Not found' }, 404));

  return app;
}

export type AppType = ReturnType<typeof createApp>;
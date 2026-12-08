/** Tasks routes */

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { asyncHandler } from '../middleware/error-handler';
import { optionalAuthMiddleware } from '../middleware/auth';
import type { Env, Task, TaskTest } from '../types';
import type { ApiContext } from '../context';

interface TestResult {
  name: string;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  error?: string;
}

export function registerTasksRoutes(router: Hono<ApiContext>) {
  // Get tasks list
  router.get('/', optionalAuthMiddleware, asyncHandler(async (c) => {
    const user = c.get('user');
    const q = c.req.query('q');
    const author = c.req.query('author');
    const level = c.req.query('level') ? parseInt(c.req.query('level')!) : undefined;
    const limit = Math.min(parseInt(c.req.query('limit') || '24'), 100);
    const offset = parseInt(c.req.query('offset') || '0');

    let query = 'SELECT * FROM tasks WHERE 1=1';
    const params: unknown[] = [];

    if (q) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      params.push(`%${q}%`, `%${q}%`);
    }
    if (author) {
      query += ' AND author_id = ?';
      params.push(author);
    }
    if (level) {
      query += ' AND level = ?';
      params.push(level);
    }

    query += ' ORDER BY level, created_at LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const tasks = await c.env.DB.prepare(query).bind(...params).all() as { results: Task[] };

    // Get user's progress if authenticated
    let progress: Record<string, boolean> = {};
    if (user) {
      const completed = await c.env.DB.prepare(
        'SELECT task_code FROM task_submissions WHERE user_id = ? AND passed = 1'
      ).bind(user.id).all() as { results: { task_code: string }[] };
      progress = Object.fromEntries(completed.results.map(r => [r.task_code, true]));
    }

    return c.json({ tasks: tasks.results, progress });
  }));

  // Get single task
  router.get('/:code', optionalAuthMiddleware, asyncHandler(async (c) => {
    const code = c.req.param('code');
    const user = c.get('user');

    const task = await c.env.DB.prepare('SELECT * FROM tasks WHERE code = ?').bind(code).first() as Task | null;

    if (!task) {
      return c.json({ error: 'Task not found', code: 'NOT_FOUND' }, 404);
    }

    // Parse tests from JSON (DB stores as string, Task interface has TaskTest[])
    const tests = JSON.parse(task.tests as unknown as string) as TaskTest[];

    let userProgress = { completed: false, bestTime: null };
    if (user) {
      const submission = await c.env.DB.prepare(
        'SELECT execution_time FROM task_submissions WHERE user_id = ? AND task_code = ? AND passed = 1 ORDER BY execution_time ASC LIMIT 1'
      ).bind(user.id, code).first();
      userProgress = {
        completed: !!submission,
        bestTime: submission?.execution_time || null,
      };
    }

    return c.json({
      task: { ...task, tests: tests as any },
      progress: userProgress,
    });
  }));

  // Create task (authenticated)
  const createTaskSchema = z.object({
    title: z.string().min(5).max(100),
    description: z.string().min(10).max(5000),
    level: z.number().int().min(1).max(3),
    tests: z.array(z.object({
      input: z.string(),
      expected_output: z.string(),
      name: z.string().optional(),
    })).min(1).max(20),
    starter_code: z.string().optional(),
  });

  router.post('/', zValidator('json', createTaskSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    const { title, description, level, tests, starter_code } = c.req.valid('json');

    const code = generateTaskCode(title);
    const now = Date.now();

    await c.env.DB.prepare(
      `INSERT INTO tasks (code, title, description, level, tests, starter_code, author_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(code, title, description, level, JSON.stringify(tests), starter_code || '', user.id, now, now).run();

    return c.json({ task: { code, title, description, level, tests, starter_code, author_id: user.id } });
  }));

  // Submit task solution
  const submitSchema = z.object({
    code: z.string().max(100000),
  });

  router.post('/:code/submit', zValidator('json', submitSchema), asyncHandler(async (c) => {
    const user = c.get('user');
    if (!user) return c.json({ error: 'Auth required', code: 'UNAUTHORIZED' }, 401);

    const taskCode = c.req.param('code');
    const { code } = c.req.valid('json');

    const task = await c.env.DB.prepare('SELECT * FROM tasks WHERE code = ?').bind(taskCode).first() as Task | null;
    if (!task) return c.json({ error: 'Task not found' }, 404);

    const tests = JSON.parse(task.tests as unknown as string) as TaskTest[];

    // In a real implementation, this would call a Python execution service
    // For now, simulate judging
    const results = await judgeCode(code, tests);
    const passed = results.every(r => r.passed);
    const executionTime = Math.floor(Math.random() * 500) + 50; // Simulated

    await c.env.DB.prepare(
      `INSERT INTO task_submissions (user_id, task_code, code, passed, tests, execution_time, submitted_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).bind(user.id, taskCode, code, passed ? 1 : 0, JSON.stringify(results), executionTime, Date.now()).run();

    return c.json({ passed, tests: results, executionTime });
  }));
}

async function judgeCode(userCode: string, tests: TaskTest[]): Promise<TestResult[]> {
  // This would call the Python execution service
  // Placeholder implementation
  return tests.map(test => ({
    name: test.name || 'Test',
    passed: Math.random() > 0.3, // Simulate
    input: test.input,
    expected: test.expected_output,
    actual: test.expected_output, // Would be actual output
  }));
}

function generateTaskCode(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40)
    + '-' + Math.random().toString(36).slice(2, 6);
}
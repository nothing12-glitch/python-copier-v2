/** API types */

export interface Env {
  DB: D1Database;
  SESSIONS: KVNamespace;
  CACHE: KVNamespace;
  ASSETS: R2Bucket;
  AI: Ai;
  ALLOWED_ORIGIN: string;
  SESSION_SECRET: string;
  GH_CLIENT_ID: string;
  GH_CLIENT_SECRET: string;
}

export interface User {
  id: string;
  handle: string;
  display_name: string;
  avatar_url: string;
  background_url: string;
  is_cloud: boolean;
  created_at: number;
  updated_at: number;
}

export interface Session {
  id: string;
  user_id: string;
  handle: string;
  created_at: number;
  expires_at: number;
}

export interface SaveData {
  user_id: string;
  version: number;
  data: string; // JSON stringified store
  updated_at: number;
  device_id: string;
}

export interface SeasonSync {
  user_id: string;
  month: string; // YYYY-MM
  xp: number;
  league: number;
  days_with_bonus: number;
  updated_at: number;
}

export interface Task {
  code: string;
  title: string;
  description: string;
  level: number;
  tests: TaskTest[];
  author_id: string | null;
  created_at: number;
  updated_at: number;
}

export interface TaskTest {
  input: string;
  expected_output: string;
  name?: string;
}

export interface TaskSubmission {
  task_code: string;
  code: string;
  passed: boolean;
  tests: TestResult[];
  execution_time: number;
  submitted_at: number;
}

export interface TestResult {
  name: string;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  error?: string;
}

export interface Feedback {
  id: string;
  user_id: string | null;
  type: 'bug' | 'feature' | 'general';
  message: string;
  page: string;
  user_agent: string;
  created_at: number;
}

export interface Module {
  name: string;
  version: string;
  description: string;
  imports: string[];
  category: string;
  size: number;
  from_pypi: boolean;
  dependencies: string[];
  downloads: number;
  created_at: number;
  updated_at: number;
}

export interface CollabRoom {
  id: string;
  owner_handle: string;
  name: string;
  type: 'editor' | 'turtle' | 'course';
  data: string | null; // Yjs doc state
  created_at: number;
  updated_at: number;
}

export interface CollabParticipant {
  room_id: string;
  handle: string;
  color: string;
  cursor_position: string | null; // JSON
  joined_at: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  has_more: boolean;
}
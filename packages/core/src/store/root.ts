/** Root store using Preact Signals */

import { signal, Signal } from '@preact/signals';
import type {
  User, Toast,
  AuthState, UIState, PyodideState, SeasonState,
  CourseState, TasksState, ModulesState, GamesState, ProfileState,
  RootStore, LessonProgress, TaskTest, TestResult,
  Module, GameScore, MonthlyStats
} from '../types';
import { eventBus } from '../event-bus';

// ===== Auth State =====
const initialAuth: AuthState = {
  user: null,
  isLoggedIn: false,
  token: null,
  login: async () => {},
  loginWithGitHub: () => {},
  logout: () => {},
  adoptCloud: async () => false,
  restoreSession: async () => {},
};

export const auth = signal<AuthState>(initialAuth);

// ===== UI State =====
const initialUI: UIState = {
  theme: 'auto',
  language: 'uk',
  focusMode: false,
  sidebarOpen: true,
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
  setTheme: () => {},
  setLanguage: () => {},
  toggleFocusMode: () => {},
  toggleSidebar: () => {},
};

export const ui = signal<UIState>(initialUI);

// ===== Pyodide State =====
const initialPyodide: PyodideState = {
  initialized: false,
  loading: false,
  error: null,
  version: null,
  packages: [],
};

export const pyodide = signal<PyodideState>(initialPyodide);

// ===== Season State =====
const initialSeason: SeasonState = {
  xp: 0,
  league: 0,
  daysWithBonus: 0,
  monthlyStats: {},
};

export const season = signal<SeasonState>(initialSeason);

// ===== Course State =====
const initialCourse: CourseState = {
  currentLesson: null,
  completedLessons: new Set(),
  lessonProgress: {},
  startLesson: () => {},
  completeLesson: () => {},
  getProgress: () => undefined,
};

export const course = signal<CourseState>(initialCourse);

// ===== Tasks State =====
const initialTasks: TasksState = {
  tasks: [],
  completedTasks: new Set(),
  submissions: [],
  loadTasks: async () => {},
  submitTask: async () => ({ taskCode: '', code: '', passed: false, tests: [], executionTime: 0, submittedAt: 0 }),
};

export const tasks = signal<TasksState>(initialTasks);

// ===== Modules State =====
const initialModules: ModulesState = {
  modules: [],
  installedModules: new Set(),
  loadModules: async () => {},
  installModule: async () => {},
  uninstallModule: async () => {},
};

export const modules = signal<ModulesState>(initialModules);

// ===== Games State =====
const initialGames: GamesState = {
  scores: new Map(),
  highScores: new Map(),
  recordScore: () => {},
  getHighScore: () => undefined,
};

export const games = signal<GamesState>(initialGames);

// ===== Profile State =====
const initialProfile: ProfileState = {
  avatar: '',
  background: '',
  displayName: '',
  stats: {},
  achievements: new Set(),
  updateAvatar: () => {},
  updateBackground: () => {},
  updateDisplayName: () => {},
  incrementStat: () => {},
  unlockAchievement: () => {},
};

export const profile = signal<ProfileState>(initialProfile);

// ===== Root Store =====
export const rootStore: RootStore = {
  auth,
  ui,
  pyodide,
  season,
  course,
  tasks,
  modules,
  games,
  profile,
};

// Initialize actions after signals are created
function initActions() {
  // UI actions
  ui.value = {
    ...ui.value,
    addToast: (toast: Omit<Toast, 'id'>) => {
      const id = crypto.randomUUID();
      ui.value = {
        ...ui.value,
        toasts: [...ui.value.toasts, { ...toast, id }],
      };
      setTimeout(() => ui.value.removeToast(id), toast.duration || 5000);
    },
    removeToast: (id: string) => {
      ui.value = { ...ui.value, toasts: ui.value.toasts.filter((t) => t.id !== id) };
    },
    setTheme: (theme: 'light' | 'dark' | 'auto') => {
      ui.value = { ...ui.value, theme };
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
      }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('theme', theme);
      }
    },
    setLanguage: (lang: string) => {
      ui.value = { ...ui.value, language: lang };
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('language', lang);
      }
      eventBus.emit('language:change', { lang });
    },
    toggleFocusMode: () => {
      ui.value = { ...ui.value, focusMode: !ui.value.focusMode };
      if (typeof document !== 'undefined') {
        document.body.classList.toggle('focus-mode', ui.value.focusMode);
      }
    },
    toggleSidebar: () => {
      ui.value = { ...ui.value, sidebarOpen: !ui.value.sidebarOpen };
    },
  };

  // Auth actions
  auth.value = {
    ...auth.value,
    login: async (creds: { handle: string; password: string }) => {
      // TODO: Call API
      const user: User = {
        id: '1',
        handle: creds.handle,
        displayName: creds.handle,
        avatar: '',
        background: '',
        isCloud: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      auth.value = { ...auth.value, user, isLoggedIn: true, token: 'local-token' };
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('auth_token', 'local-token');
        localStorage.setItem('auth_user', JSON.stringify(user));
      }
      eventBus.emit('user:login', { user });
    },
    loginWithGitHub: (returnUrl?: string) => {
      if (typeof window !== 'undefined') {
        window.location.href = `/api/oauth/github/start?return=${encodeURIComponent(returnUrl || '/')}`;
      }
    },
    logout: () => {
      auth.value = { ...auth.value, user: null, isLoggedIn: false, token: null };
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }
      eventBus.emit('user:logout', undefined);
    },
    adoptCloud: async () => false,
    restoreSession: async () => {},
  };
}

// Initialize actions
initActions();
/** Core package - shared kernel functionality */

// Types (interfaces only, no implementations)
export type {
  RootStore,
  PyodideManager,
  I18nManager,
  EventBus,
  PluginRegistry,
  KernelContext,
  FeatureModule,
  RouteDefinition,
  Plugin,
  PluginContext,
  PluginStore,
  CodeRunner,
  UIPanelDefinition,
  MenuItemDefinition,
  CommandDefinition,
  CodeEditor,
  ExecutionResult,
  OutputLine,
  JSONSchema,
  JSONSchemaProperty,
  Signal,
  PyodideInitOptions,
  PyodideFS,
  AuthState,
  UIState,
  PyodideState,
  SeasonState,
  MonthlyStats,
  CourseState,
  LessonProgress,
  TasksState,
  Task,
  TaskTest,
  TaskSubmission,
  TestResult,
  ModulesState,
  Module,
  GamesState,
  GameScore,
  ProfileState,
  User,
  Toast,
  AppEvents,
  Router,
} from './types';

// Re-export preact namespace
export type { preact } from './types';

// Implementations
export { eventBus } from './event-bus';
export { pluginRegistry } from './plugin-registry';
export { rootStore, auth, ui, pyodide, season, course, tasks, modules, games, profile } from './store/root';
export { i18nManager, initI18n, useI18n, extractMessages } from './i18n-manager';
// Router exports - use .js extension for cross-package compatibility
export { router, createRouter, RouterProvider, Routes, useRouter, createRoutesElement } from './router.js';
export { pyodideManager, PyodideManagerImpl } from './pyodide-manager';
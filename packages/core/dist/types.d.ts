/** Core kernel types for python-copier v2 */
export interface RootStore {
    auth: Signal<AuthState>;
    ui: Signal<UIState>;
    pyodide: Signal<PyodideState>;
    season: Signal<SeasonState>;
    course: Signal<CourseState>;
    tasks: Signal<TasksState>;
    modules: Signal<ModulesState>;
    games: Signal<GamesState>;
    profile: Signal<ProfileState>;
}
export interface PyodideManager {
    initialized: boolean;
    init(options?: PyodideInitOptions): Promise<void>;
    runCode(code: string): Promise<ExecutionResult>;
    interrupt(): void;
    addPackage(pkg: string): Promise<void>;
    fs: PyodideFS;
}
export interface I18nManager {
    locale: string;
    messages: Record<string, string>;
    availableLocales: string[];
    isReady: boolean;
    setLocale: (locale: string) => Promise<void>;
    t: (key: string, params?: Record<string, string | number>) => string;
    tRich: (key: string, params?: Record<string, string | number>) => {
        text: string;
        parts: Array<{
            key: string;
            value: string;
        }>;
    };
}
export interface EventBus {
    emit<K extends keyof AppEvents>(event: K, data: AppEvents[K]): void;
    on<K extends keyof AppEvents>(event: K, handler: (data: AppEvents[K]) => void): () => void;
    once<K extends keyof AppEvents>(event: K, handler: (data: AppEvents[K]) => void): void;
    off<K extends keyof AppEvents>(event: K, handler: (data: AppEvents[K]) => void): void;
}
export interface PluginRegistry {
    register(plugin: Plugin): void;
    unregister(name: string): void;
    get(name: string): Plugin | undefined;
    getAll(): Plugin[];
    getCodeRunners(): CodeRunner[];
    getUIPanels(): UIPanelDefinition[];
    getMenuItems(): MenuItemDefinition[];
    getCommands(): CommandDefinition[];
}
export interface KernelContext {
    router: Router;
    store: RootStore;
    pyodide: PyodideManager;
    i18n: I18nManager;
    eventBus: EventBus;
    plugins: PluginRegistry;
}
export interface FeatureModule {
    name: string;
    routes: RouteDefinition[];
    init(ctx: KernelContext): Promise<void> | void;
    cleanup?(): void;
}
export interface RouteDefinition {
    path: string;
    component: () => Promise<{
        default: preact.ComponentType;
    }>;
    guards?: string[];
    preload?: boolean;
    meta?: Record<string, unknown>;
}
export interface Plugin {
    name: string;
    version: string;
    provides?: string[];
    requires?: string[];
    configSchema?: JSONSchema;
    install(ctx: PluginContext): Promise<void> | void;
    uninstall?(): Promise<void> | void;
}
export interface PluginContext {
    registerCodeRunner(name: string, runner: CodeRunner): void;
    registerUIPanel(panel: UIPanelDefinition): void;
    registerMenuItem(item: MenuItemDefinition): void;
    registerCommand(cmd: CommandDefinition): void;
    store: PluginStore;
    events: EventBus;
}
export interface PluginStore {
    get<T>(key: string): T | undefined;
    set<T>(key: string, value: T): void;
    delete(key: string): void;
    clear(): void;
}
export interface CodeRunner {
    name: string;
    language: string;
    run(code: string, stdin?: string): Promise<ExecutionResult>;
    interrupt(): void;
}
export interface UIPanelDefinition {
    id: string;
    title: string;
    icon: string;
    component: () => Promise<{
        default: preact.ComponentType;
    }>;
    position: 'sidebar' | 'fab' | 'modal' | 'bottom-sheet';
    defaultOpen?: boolean;
}
export interface MenuItemDefinition {
    id: string;
    label: string;
    icon?: string;
    section: 'navigation' | 'account' | 'tools';
    action: () => void;
    shortcut?: string;
}
export interface CommandDefinition {
    id: string;
    title: string;
    shortcut?: string;
    handler: (editor: CodeEditor) => void;
    when?: string;
}
export interface CodeEditor {
    getValue(): string;
    setValue(value: string): void;
    getSelection(): {
        start: number;
        end: number;
    };
    getError(): Error | null;
    focus(): void;
}
export interface ExecutionResult {
    stdout: string;
    stderr: string;
    result?: unknown;
    error?: string;
    executionTime: number;
    lines: OutputLine[];
}
export interface OutputLine {
    type: 'stdout' | 'stderr' | 'result' | 'error' | 'input-prompt';
    text: string;
    timestamp: number;
    lineNumber?: number;
}
export interface JSONSchema {
    type: 'object';
    properties: Record<string, JSONSchemaProperty>;
    required?: string[];
    additionalProperties?: boolean;
}
export interface JSONSchemaProperty {
    type: 'string' | 'number' | 'boolean' | 'object' | 'array';
    title?: string;
    description?: string;
    default?: unknown;
    enum?: unknown[];
    items?: JSONSchemaProperty;
}
export interface Signal<T> {
    value: T;
    peek(): T;
}
export interface PyodideInitOptions {
    preload?: string[];
    stdin?: (prompt: string) => Promise<string>;
    stdout?: (line: string) => void;
    stderr?: (line: string) => void;
}
export interface PyodideFS {
    writeFile(path: string, data: string | Uint8Array): Promise<void>;
    readFile(path: string, encoding?: 'utf8'): Promise<string>;
    unlink(path: string): Promise<void>;
    readdir(path: string): Promise<string[]>;
    mkdir(path: string): Promise<void>;
}
export interface AuthState {
    user: User | null;
    isLoggedIn: boolean;
    token: string | null;
    login: (creds: {
        handle: string;
        password: string;
    }) => Promise<void>;
    loginWithGitHub: (returnUrl?: string) => void;
    logout: () => void;
    adoptCloud: () => Promise<boolean>;
    restoreSession: () => Promise<void>;
}
export interface UIState {
    theme: 'light' | 'dark' | 'auto';
    language: string;
    focusMode: boolean;
    sidebarOpen: boolean;
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;
    setTheme: (theme: 'light' | 'dark' | 'auto') => void;
    setLanguage: (lang: string) => void;
    toggleFocusMode: () => void;
    toggleSidebar: () => void;
}
export interface PyodideState {
    initialized: boolean;
    loading: boolean;
    error: string | null;
    version: string | null;
    packages: string[];
}
export interface SeasonState {
    xp: number;
    league: number;
    daysWithBonus: number;
    monthlyStats: Record<string, MonthlyStats>;
}
export interface MonthlyStats {
    xp: number;
    league: number;
    daysWithBonus: number;
    updatedAt: number;
}
export interface CourseState {
    currentLesson: string | null;
    completedLessons: Set<string>;
    lessonProgress: Record<string, LessonProgress>;
    startLesson: (id: string) => void;
    completeLesson: (id: string) => void;
    getProgress: (id: string) => LessonProgress | undefined;
}
export interface LessonProgress {
    completed: boolean;
    completedAt: number;
    attempts: number;
    bestTime: number | null;
}
export interface TasksState {
    tasks: Task[];
    completedTasks: Set<string>;
    submissions: TaskSubmission[];
    loadTasks: () => Promise<void>;
    submitTask: (code: string, taskCode: string) => Promise<TaskSubmission>;
}
export interface Task {
    code: string;
    title: string;
    description: string;
    level: number;
    tests: TaskTest[];
    starterCode?: string;
    authorId: string | null;
    createdAt: number;
    updatedAt: number;
}
export interface TaskTest {
    input: string;
    expectedOutput: string;
    name?: string;
}
export interface TaskSubmission {
    taskCode: string;
    code: string;
    passed: boolean;
    tests: TestResult[];
    executionTime: number;
    submittedAt: number;
}
export interface TestResult {
    name: string;
    passed: boolean;
    input: string;
    expected: string;
    actual: string;
    error?: string;
}
export interface ModulesState {
    modules: Module[];
    installedModules: Set<string>;
    loadModules: () => Promise<void>;
    installModule: (name: string) => Promise<void>;
    uninstallModule: (name: string) => Promise<void>;
}
export interface Module {
    name: string;
    version: string;
    description: string;
    imports: string[];
    category: string;
    size: number;
    fromPyPI: boolean;
    dependencies: string[];
    downloads: number;
    createdAt: number;
    updatedAt: number;
}
export interface GamesState {
    scores: Map<string, GameScore>;
    highScores: Map<string, GameScore>;
    recordScore: (game: string, score: number) => void;
    getHighScore: (game: string) => GameScore | undefined;
}
export interface GameScore {
    value: number;
    achievedAt: number;
    userId: string;
}
export interface ProfileState {
    avatar: string;
    background: string;
    displayName: string;
    stats: Record<string, number>;
    achievements: Set<string>;
    updateAvatar: (url: string) => void;
    updateBackground: (url: string) => void;
    updateDisplayName: (name: string) => void;
    incrementStat: (key: string, value?: number) => void;
    unlockAchievement: (id: string) => void;
}
export interface User {
    id: string;
    handle: string;
    displayName: string;
    avatar: string;
    background: string;
    isCloud: boolean;
    createdAt: number;
    updatedAt: number;
}
export interface Toast {
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    title: string;
    message?: string;
    duration?: number;
    action?: {
        label: string;
        handler: () => void;
    };
}
export interface AppEvents {
    'route:change': {
        from: string;
        to: string;
    };
    'pyodide:ready': {
        version: string;
    };
    'pyodide:error': {
        error: Error;
    };
    'user:login': {
        user: User;
    };
    'user:logout': void;
    'user:sync': {
        source: 'local' | 'cloud';
    };
    'module:install': {
        name: string;
    };
    'module:uninstall': {
        name: string;
    };
    'code:run': {
        code: string;
        feature: string;
    };
    'code:complete': {
        result: ExecutionResult;
    };
    'settings:change': {
        key: string;
        value: unknown;
    };
    'language:change': {
        lang: string;
    };
    'theme:change': {
        theme: 'light' | 'dark' | 'auto';
    };
    'focus:toggle': {
        enabled: boolean;
    };
    'toast:show': Toast;
    'plugin:install': {
        name: string;
    };
    'plugin:uninstall': {
        name: string;
    };
}
import type * as preact from 'preact';
export type { preact };
export interface Router {
    navigate(path: string, options?: {
        replace?: boolean;
    }): void;
    subscribe(listener: (path: string) => void): () => void;
}
//# sourceMappingURL=types.d.ts.map
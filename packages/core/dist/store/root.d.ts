/** Root store using Preact Signals */
import { Signal } from '@preact/signals';
import type { AuthState, UIState, PyodideState, SeasonState, CourseState, TasksState, ModulesState, GamesState, ProfileState, RootStore } from '../types';
export declare const auth: Signal<AuthState>;
export declare const ui: Signal<UIState>;
export declare const pyodide: Signal<PyodideState>;
export declare const season: Signal<SeasonState>;
export declare const course: Signal<CourseState>;
export declare const tasks: Signal<TasksState>;
export declare const modules: Signal<ModulesState>;
export declare const games: Signal<GamesState>;
export declare const profile: Signal<ProfileState>;
export declare const rootStore: RootStore;
//# sourceMappingURL=root.d.ts.map
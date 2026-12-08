/** Lightweight event bus for decoupled communication */
import type { AppEvents } from './types';
type EventMap = AppEvents;
type EventName = keyof EventMap;
type EventPayload<T extends EventName> = EventMap[T];
type Listener<T> = (payload: T) => void;
type Unsubscribe = () => void;
export declare class EventBus {
    private listeners;
    on<T extends EventName>(event: T, listener: Listener<EventPayload<T>>): Unsubscribe;
    off<T extends EventName>(event: T, listener: Listener<EventPayload<T>>): void;
    emit<T extends EventName>(event: T, payload: EventPayload<T>): void;
    once<T extends EventName>(event: T): Promise<EventPayload<T>>;
    clear(): void;
}
export declare const eventBus: EventBus;
export declare const Events: {
    readonly onRouteChange: (listener: (payload: AppEvents["route:change"]) => void) => Unsubscribe;
    readonly onPyodideReady: (listener: (payload: AppEvents["pyodide:ready"]) => void) => Unsubscribe;
    readonly onUserLogin: (listener: (payload: AppEvents["user:login"]) => void) => Unsubscribe;
    readonly onCodeRun: (listener: (payload: AppEvents["code:run"]) => void) => Unsubscribe;
    readonly onToast: (listener: (payload: AppEvents["toast:show"]) => void) => Unsubscribe;
    readonly showToast: (toast: Omit<AppEvents["toast:show"], "id">) => void;
};
export {};
//# sourceMappingURL=event-bus.d.ts.map
/** Lightweight event bus for decoupled communication */

import type { AppEvents } from './types';

type EventMap = AppEvents;
type EventName = keyof EventMap;
type EventPayload<T extends EventName> = EventMap[T];

type Listener<T> = (payload: T) => void;
type Unsubscribe = () => void;

export class EventBus {
  private listeners = new Map<EventName, Set<Listener<unknown>>>();

  on<T extends EventName>(event: T, listener: Listener<EventPayload<T>>): Unsubscribe {
    const set = this.listeners.get(event) || new Set();
    set.add(listener as Listener<unknown>);
    this.listeners.set(event, set);
    return () => this.off(event, listener);
  }

  off<T extends EventName>(event: T, listener: Listener<EventPayload<T>>): void {
    const set = this.listeners.get(event);
    if (set) {
      set.delete(listener as Listener<unknown>);
      if (set.size === 0) this.listeners.delete(event);
    }
  }

  emit<T extends EventName>(event: T, payload: EventPayload<T>): void {
    const set = this.listeners.get(event);
    if (set) {
      for (const listener of set) {
        try {
          listener(payload);
        } catch (err) {
          console.error(`EventBus error in "${event}":`, err);
        }
      }
    }
  }

  once<T extends EventName>(event: T): Promise<EventPayload<T>> {
    return new Promise((resolve) => {
      const off = this.on(event, (payload) => {
        off();
        resolve(payload);
      });
    });
  }

  clear(): void {
    this.listeners.clear();
  }
}

export const eventBus = new EventBus();

// Typed helpers for common events
export const Events = {
  onRouteChange: (listener: (payload: AppEvents['route:change']) => void) =>
    eventBus.on('route:change', listener),
  onPyodideReady: (listener: (payload: AppEvents['pyodide:ready']) => void) =>
    eventBus.on('pyodide:ready', listener),
  onUserLogin: (listener: (payload: AppEvents['user:login']) => void) =>
    eventBus.on('user:login', listener),
  onCodeRun: (listener: (payload: AppEvents['code:run']) => void) =>
    eventBus.on('code:run', listener),
  onToast: (listener: (payload: AppEvents['toast:show']) => void) =>
    eventBus.on('toast:show', listener),
  showToast: (toast: Omit<AppEvents['toast:show'], 'id'>) =>
    eventBus.emit('toast:show', { ...toast, id: crypto.randomUUID() } as AppEvents['toast:show']),
} as const;
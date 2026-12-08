/** Lightweight event bus for decoupled communication */
export class EventBus {
    listeners = new Map();
    on(event, listener) {
        const set = this.listeners.get(event) || new Set();
        set.add(listener);
        this.listeners.set(event, set);
        return () => this.off(event, listener);
    }
    off(event, listener) {
        const set = this.listeners.get(event);
        if (set) {
            set.delete(listener);
            if (set.size === 0)
                this.listeners.delete(event);
        }
    }
    emit(event, payload) {
        const set = this.listeners.get(event);
        if (set) {
            for (const listener of set) {
                try {
                    listener(payload);
                }
                catch (err) {
                    console.error(`EventBus error in "${event}":`, err);
                }
            }
        }
    }
    once(event) {
        return new Promise((resolve) => {
            const off = this.on(event, (payload) => {
                off();
                resolve(payload);
            });
        });
    }
    clear() {
        this.listeners.clear();
    }
}
export const eventBus = new EventBus();
// Typed helpers for common events
export const Events = {
    onRouteChange: (listener) => eventBus.on('route:change', listener),
    onPyodideReady: (listener) => eventBus.on('pyodide:ready', listener),
    onUserLogin: (listener) => eventBus.on('user:login', listener),
    onCodeRun: (listener) => eventBus.on('code:run', listener),
    onToast: (listener) => eventBus.on('toast:show', listener),
    showToast: (toast) => eventBus.emit('toast:show', { ...toast, id: crypto.randomUUID() }),
};

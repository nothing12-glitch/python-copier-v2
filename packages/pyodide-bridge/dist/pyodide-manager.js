/** Pyodide manager - runs Pyodide in a Web Worker via Comlink */
import { eventBus } from '@python-copier/core';
import { pyodide as pyodideStore } from '@python-copier/core';
const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/';
let worker = null;
let requestId = 0;
const pending = new Map();
const stdoutListeners = new Set();
const stderrListeners = new Set();
const inputRequestListeners = new Set();
// Store pending input resolvers for runCode
const pendingInputResolvers = new Map();
async function handleWorkerMessage(event) {
    const { id, type, payload } = event.data;
    switch (type) {
        case 'ready': {
            pyodideStore.value = { ...pyodideStore.value, initialized: true, loading: false, error: null, version: payload };
            eventBus.emit('pyodide:ready', { version: payload });
            break;
        }
        case 'result': {
            const resolve = pending.get(id);
            if (resolve) {
                resolve(event.data);
                pending.delete(id);
            }
            break;
        }
        case 'stdout': {
            for (const listener of stdoutListeners)
                listener(payload);
            break;
        }
        case 'stderr': {
            for (const listener of stderrListeners)
                listener(payload);
            break;
        }
        case 'input-request': {
            const prompt = payload;
            // First, try the pending input resolver from runCode
            const resolver = pendingInputResolvers.get(prompt);
            if (resolver) {
                // We'll wait for the resolver to be called externally
                // For now, create a promise that will be resolved when input is provided
                const inputPromise = new Promise((resolve) => {
                    pendingInputResolvers.set(prompt, resolve);
                });
                const input = await inputPromise;
                worker?.postMessage({ id, type: 'stdin', payload: input });
                break;
            }
            // Otherwise, ask registered UI listeners
            let resolved = false;
            for (const listener of inputRequestListeners) {
                try {
                    const input = await listener(prompt);
                    if (!resolved) {
                        resolved = true;
                        worker?.postMessage({ id, type: 'stdin', payload: input });
                    }
                }
                catch {
                    // Listener failed, try next
                }
            }
            if (!resolved) {
                // No listener provided input, send empty
                worker?.postMessage({ id, type: 'stdin', payload: '' });
            }
            break;
        }
        case 'error': {
            const resolve = pending.get(id);
            if (resolve) {
                resolve({ ...event.data, type: 'error', payload: { error: payload } });
                pending.delete(id);
            }
            pyodideStore.value = { ...pyodideStore.value, initialized: false, loading: false, error: payload };
            eventBus.emit('pyodide:error', { error: new Error(payload) });
            break;
        }
        case 'installed':
        case 'loaded': {
            const resolve = pending.get(id);
            if (resolve) {
                resolve(event.data);
                pending.delete(id);
            }
            break;
        }
    }
}
function sendMessage(type, payload) {
    return new Promise((resolve, reject) => {
        if (!worker)
            return reject(new Error('Worker not initialized'));
        const id = ++requestId;
        pending.set(id, resolve);
        worker.postMessage({ id, type, payload });
        // Timeout after 5 minutes for long-running code
        setTimeout(() => {
            if (pending.has(id)) {
                pending.delete(id);
                reject(new Error('Pyodide request timeout'));
            }
        }, 5 * 60 * 1000);
    });
}
// Export function to resolve pending input (for UI components)
export function resolvePendingInput(prompt, input) {
    const resolver = pendingInputResolvers.get(prompt);
    if (resolver) {
        resolver(input);
        pendingInputResolvers.delete(prompt);
    }
}
export class PyodideManager {
    _initialized = false;
    get initialized() {
        return this._initialized;
    }
    async init(options = {}) {
        if (this._initialized)
            return;
        pyodideStore.value = { ...pyodideStore.value, loading: true };
        // Create worker
        worker = new Worker(new URL('./pyodide.worker.ts', import.meta.url), { type: 'module', name: 'pyodide-worker' });
        worker.onmessage = handleWorkerMessage;
        worker.onerror = (err) => {
            console.error('Pyodide worker error:', err);
            pyodideStore.value = { ...pyodideStore.value, loading: false, error: err.message };
            eventBus.emit('pyodide:error', { error: new Error(err.message) });
        };
        // Initialize Pyodide
        await sendMessage('init', { indexURL: PYODIDE_CDN, preload: options.preload || [] });
        // Install turtle/tkinter
        await this.installPyGui();
        // Apply browser compatibility shims
        await this.applyBrowserCompat();
        this._initialized = true;
        // Update store with runCode etc.
        pyodideStore.value.runCode = this.runCode.bind(this);
        pyodideStore.value.installPackage = this.installPackage.bind(this);
        pyodideStore.value.loadPackagesFromImports = this.loadPackagesFromImports.bind(this);
        pyodideStore.value.interrupt = this.interrupt.bind(this);
    }
    async installPyGui() {
        // This would load the turtle/tkinter implementation from pygui.js
        // For now, we'll inject it as a Python script
        const pyguiCode = await fetch('/pygui.py').then(r => r.text()).catch(() => '');
        if (pyguiCode) {
            await this.runCode(pyguiCode);
        }
    }
    async applyBrowserCompat() {
        const compatCode = `
import os
# Polyfill missing functions
if not hasattr(os, 'geteuid'):
    os.geteuid = lambda: 1000
if not hasattr(os, 'getegid'):
    os.getegid = lambda: 1000
`;
        await this.runCode(compatCode);
    }
    async runCode(code, stdin) {
        if (!this.initialized)
            await this.init();
        const startTime = performance.now();
        const lines = [];
        return new Promise((resolve, reject) => {
            const id = ++requestId;
            const stdoutHandler = (text) => {
                lines.push({ type: 'stdout', text, timestamp: Date.now() });
            };
            const stderrHandler = (text) => {
                lines.push({ type: 'stderr', text, timestamp: Date.now() });
            };
            stdoutListeners.add(stdoutHandler);
            stderrListeners.add(stderrHandler);
            sendMessage('run', { code, stdin })
                .then((response) => {
                const executionTime = performance.now() - startTime;
                const payload = response.payload;
                resolve({
                    ...payload,
                    executionTime,
                    lines,
                });
            })
                .catch(reject)
                .finally(() => {
                stdoutListeners.delete(stdoutHandler);
                stderrListeners.delete(stderrHandler);
            });
        });
    }
    async installPackage(name) {
        if (!this.initialized)
            await this.init();
        await sendMessage('installPackage', { name });
        pyodideStore.value = { ...pyodideStore.value, packages: [...pyodideStore.value.packages, name] };
    }
    async loadPackagesFromImports(code) {
        if (!this.initialized)
            await this.init();
        const response = await sendMessage('loadPackagesFromImports', { code });
        return response.payload;
    }
    interrupt() {
        worker?.postMessage({ id: ++requestId, type: 'interrupt', payload: {} });
    }
    // Compatibility with core PyodideManager interface
    async addPackage(pkg) {
        return this.installPackage(pkg);
    }
    get fs() {
        // Stub for PyodideFS interface
        return {
            writeFile: async () => { },
            readFile: async () => '',
            unlink: async () => { },
            readdir: async () => [],
            mkdir: async () => { },
        };
    }
    onStdout(listener) {
        stdoutListeners.add(listener);
        return () => stdoutListeners.delete(listener);
    }
    onStderr(listener) {
        stderrListeners.add(listener);
        return () => stderrListeners.delete(listener);
    }
    onInputRequest(listener) {
        inputRequestListeners.add(listener);
        return () => inputRequestListeners.delete(listener);
    }
}
export const pyodideManager = new PyodideManager();

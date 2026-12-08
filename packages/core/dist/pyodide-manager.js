/** Pyodide manager interface - thin wrapper for the implementation in pyodide-bridge */
export class PyodideManagerImpl {
    _initialized = false;
    _initPromise = null;
    get initialized() {
        return this._initialized;
    }
    async init(options = {}) {
        if (this._initPromise)
            return this._initPromise;
        this._initPromise = this._doInit(options);
        return this._initPromise;
    }
    async _doInit(options) {
        // This will be implemented by the pyodide-bridge package
        // For now, just mark as initialized to prevent blocking
        this._initialized = true;
    }
    async runCode(code) {
        if (!this._initialized)
            await this.init();
        throw new Error('Pyodide not initialized - pyodide-bridge package required');
    }
    interrupt() {
        // Implementation in pyodide-bridge
    }
    async addPackage(pkg) {
        if (!this._initialized)
            await this.init();
        throw new Error('Pyodide not initialized - pyodide-bridge package required');
    }
    get fs() {
        throw new Error('Pyodide not initialized - pyodide-bridge package required');
    }
}
export const pyodideManager = new PyodideManagerImpl();

/** Pyodide manager interface - thin wrapper for the implementation in pyodide-bridge */

import type { PyodideManager as PyodideManagerInterface, PyodideInitOptions, ExecutionResult, PyodideFS } from './types';

export class PyodideManagerImpl implements PyodideManagerInterface {
  private _initialized = false;
  private _initPromise: Promise<void> | null = null;

  get initialized(): boolean {
    return this._initialized;
  }

  async init(options: PyodideInitOptions = {}): Promise<void> {
    if (this._initPromise) return this._initPromise;

    this._initPromise = this._doInit(options);
    return this._initPromise;
  }

  private async _doInit(options: PyodideInitOptions): Promise<void> {
    // This will be implemented by the pyodide-bridge package
    // For now, just mark as initialized to prevent blocking
    this._initialized = true;
  }

  async runCode(code: string): Promise<ExecutionResult> {
    if (!this._initialized) await this.init();
    throw new Error('Pyodide not initialized - pyodide-bridge package required');
  }

  interrupt(): void {
    // Implementation in pyodide-bridge
  }

  async addPackage(pkg: string): Promise<void> {
    if (!this._initialized) await this.init();
    throw new Error('Pyodide not initialized - pyodide-bridge package required');
  }

  get fs(): PyodideFS {
    throw new Error('Pyodide not initialized - pyodide-bridge package required');
  }
}

export const pyodideManager = new PyodideManagerImpl();
/** Pyodide manager interface - thin wrapper for the implementation in pyodide-bridge */
import type { PyodideManager as PyodideManagerInterface, PyodideInitOptions, ExecutionResult, PyodideFS } from './types';
export declare class PyodideManagerImpl implements PyodideManagerInterface {
    private _initialized;
    private _initPromise;
    get initialized(): boolean;
    init(options?: PyodideInitOptions): Promise<void>;
    private _doInit;
    runCode(code: string): Promise<ExecutionResult>;
    interrupt(): void;
    addPackage(pkg: string): Promise<void>;
    get fs(): PyodideFS;
}
export declare const pyodideManager: PyodideManagerImpl;
//# sourceMappingURL=pyodide-manager.d.ts.map
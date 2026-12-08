/** Pyodide manager - runs Pyodide in a Web Worker via Comlink */
import type { ExecutionResult } from '@python-copier/core';
export declare function resolvePendingInput(prompt: string, input: string): void;
export declare class PyodideManager {
    private _initialized;
    get initialized(): boolean;
    init(options?: {
        preload?: string[];
    }): Promise<void>;
    private installPyGui;
    private applyBrowserCompat;
    runCode(code: string, stdin?: string): Promise<ExecutionResult>;
    installPackage(name: string): Promise<void>;
    loadPackagesFromImports(code: string): Promise<string[]>;
    interrupt(): void;
    addPackage(pkg: string): Promise<void>;
    get fs(): {
        writeFile: () => Promise<void>;
        readFile: () => Promise<string>;
        unlink: () => Promise<void>;
        readdir: () => Promise<never[]>;
        mkdir: () => Promise<void>;
    };
    onStdout(listener: (text: string) => void): () => void;
    onStderr(listener: (text: string) => void): () => void;
    onInputRequest(listener: (prompt: string) => Promise<string>): () => void;
}
export declare const pyodideManager: PyodideManager;
//# sourceMappingURL=pyodide-manager.d.ts.map
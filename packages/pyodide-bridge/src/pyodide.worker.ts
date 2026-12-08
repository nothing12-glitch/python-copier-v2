/** Pyodide Web Worker */

import { loadPyodide, type PyodideInterface } from 'pyodide';

let pyodide: PyodideInterface | null = null;
const stdinQueue: Array<{ prompt: string; resolve: (value: string) => void }> = [];

interface WorkerMessage {
  id: number;
  type: 'init' | 'run' | 'installPackage' | 'loadPackagesFromImports' | 'interrupt' | 'stdin';
  payload: unknown;
}

interface InitPayload {
  indexURL: string;
  preload: string[];
}

interface RunPayload {
  code: string;
  stdin?: string;
}

function postResponse(id: number, type: 'ready' | 'result' | 'installed' | 'loaded' | 'error' | 'stdout' | 'stderr' | 'input-request', payload: unknown) {
  self.postMessage({ id, type, payload });
}

function postStdout(text: string) {
  self.postMessage({ id: 0, type: 'stdout', payload: text });
}

function postStderr(text: string) {
  self.postMessage({ id: 0, type: 'stderr', payload: text });
}

function setupStdoutCapture() {
  pyodide?.runPython(`
import sys
import io

class StdoutCapture(io.TextIOBase):
    def write(self, s):
        if s:
            self._send_stdout(s)
        return len(s)

    def _send_stdout(self, s):
        import js
        js.postStdout(s)

class StderrCapture(io.TextIOBase):
    def write(self, s):
        if s:
            self._send_stderr(s)
        return len(s)

    def _send_stderr(self, s):
        import js
        js.postStderr(s)

sys.stdout = StdoutCapture()
sys.stderr = StderrCapture()
  `);
}

async function handleInit(message: WorkerMessage) {
  const { indexURL, preload } = message.payload as InitPayload;

  pyodide = await loadPyodide({ indexURL });

  // Preload packages
  if (preload.length > 0) {
    await pyodide.loadPackage(preload);
  }

  setupStdoutCapture();

  postResponse(message.id, 'ready', pyodide.version);
}

async function handleRun(message: WorkerMessage) {
  const { code, stdin } = message.payload as RunPayload;

  if (!pyodide) {
    postResponse(message.id, 'error', 'Pyodide not initialized');
    return;
  }

  try {
    // Setup stdin if provided
    if (stdin !== undefined) {
      pyodide.globals.set('__stdin__', stdin);
      pyodide.runPython(`
import sys
stdin_data = __stdin__.split('\\n')
stdin_iter = iter(stdin_data)
def input(prompt=''):
    try:
        return next(stdin_iter)
    except StopIteration:
        raise EOFError
builtins.input = input
      `);
    }

    // Execute code and capture result
    const result = await pyodide.runPythonAsync(code);

    postResponse(message.id, 'result', {
      stdout: '', // Captured via postStdout
      stderr: '', // Captured via postStderr
      result,
      executionTime: 0,
      lines: [],
    });
  } catch (err) {
    postResponse(message.id, 'error', err instanceof Error ? err.message : String(err));
  }
}

async function handleInstallPackage(message: WorkerMessage) {
  const { name } = message.payload as { name: string };

  if (!pyodide) {
    postResponse(message.id, 'error', 'Pyodide not initialized');
    return;
  }

  try {
    await pyodide.loadPackage(name);
    postResponse(message.id, 'installed', { name });
  } catch (err) {
    postResponse(message.id, 'error', err instanceof Error ? err.message : String(err));
  }
}

async function handleLoadPackagesFromImports(message: WorkerMessage) {
  const { code } = message.payload as { code: string };

  if (!pyodide) {
    postResponse(message.id, 'error', 'Pyodide not initialized');
    return;
  }

  try {
    await pyodide.loadPackagesFromImports(code);
    postResponse(message.id, 'loaded', {});
  } catch (err) {
    postResponse(message.id, 'error', err instanceof Error ? err.message : String(err));
  }
}

function handleInterrupt() {
  // Use the Pyodide interrupt API if available
  if (pyodide && 'interrupt' in pyodide && typeof (pyodide as { interrupt?: () => void }).interrupt === 'function') {
    (pyodide as { interrupt: () => void }).interrupt();
  }
}

function handleStdin(message: WorkerMessage) {
  const input = message.payload as string;
  // Resolve the waiting input() call
  if (stdinQueue.length > 0) {
    const { resolve } = stdinQueue.shift()!;
    resolve(input);
  }
}

self.onmessage = async (event: MessageEvent<WorkerMessage>) => {
  const message = event.data;

  switch (message.type) {
    case 'init':
      await handleInit(message);
      break;
    case 'run':
      await handleRun(message);
      break;
    case 'installPackage':
      await handleInstallPackage(message);
      break;
    case 'loadPackagesFromImports':
      await handleLoadPackagesFromImports(message);
      break;
    case 'interrupt':
      handleInterrupt();
      break;
    case 'stdin':
      handleStdin(message);
      break;
  }
};

// Export functions for Python to call via js module
declare const self: DedicatedWorkerGlobalScope & {
  postStdout: (text: string) => void;
  postStderr: (text: string) => void;
};

self.postStdout = postStdout;
self.postStderr = postStderr;
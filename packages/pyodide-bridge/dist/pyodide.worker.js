/** Pyodide Web Worker */
import { loadPyodide } from 'pyodide';
let pyodide = null;
const stdinQueue = [];
function postResponse(id, type, payload) {
    self.postMessage({ id, type, payload });
}
function postStdout(text) {
    self.postMessage({ id: 0, type: 'stdout', payload: text });
}
function postStderr(text) {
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
async function handleInit(message) {
    const { indexURL, preload } = message.payload;
    pyodide = await loadPyodide({ indexURL });
    // Preload packages
    if (preload.length > 0) {
        await pyodide.loadPackage(preload);
    }
    setupStdoutCapture();
    postResponse(message.id, 'ready', pyodide.version);
}
async function handleRun(message) {
    const { code, stdin } = message.payload;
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
    }
    catch (err) {
        postResponse(message.id, 'error', err instanceof Error ? err.message : String(err));
    }
}
async function handleInstallPackage(message) {
    const { name } = message.payload;
    if (!pyodide) {
        postResponse(message.id, 'error', 'Pyodide not initialized');
        return;
    }
    try {
        await pyodide.loadPackage(name);
        postResponse(message.id, 'installed', { name });
    }
    catch (err) {
        postResponse(message.id, 'error', err instanceof Error ? err.message : String(err));
    }
}
async function handleLoadPackagesFromImports(message) {
    const { code } = message.payload;
    if (!pyodide) {
        postResponse(message.id, 'error', 'Pyodide not initialized');
        return;
    }
    try {
        await pyodide.loadPackagesFromImports(code);
        postResponse(message.id, 'loaded', {});
    }
    catch (err) {
        postResponse(message.id, 'error', err instanceof Error ? err.message : String(err));
    }
}
function handleInterrupt() {
    // Use the Pyodide interrupt API if available
    if (pyodide && 'interrupt' in pyodide && typeof pyodide.interrupt === 'function') {
        pyodide.interrupt();
    }
}
function handleStdin(message) {
    const input = message.payload;
    // Resolve the waiting input() call
    if (stdinQueue.length > 0) {
        const { resolve } = stdinQueue.shift();
        resolve(input);
    }
}
self.onmessage = async (event) => {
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
self.postStdout = postStdout;
self.postStderr = postStderr;

/** Python Playground with Monaco Editor */

import { useSignal, useComputed } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { useI18n, rootStore } from '@python-copier/core';
import { pyodideManager } from '@python-copier/pyodide-bridge';
import { MonacoEditor } from '@python-copier/ui';

export function Playground() {
  const { t } = useI18n();
  const code = useSignal(`print("Привіт, python-copier v2! 🐍")\n\n# Спробуйте:\nimport numpy as np\narr = np.array([1, 2, 3])\nprint(arr * 2)`);
  const output = useSignal<OutputLine[]>([]);
  const running = useSignal(false);
  const showOutput = useSignal(true);

  const pyodideStatus = rootStore.pyodide.value;

  // Initialize Pyodide on mount
  useEffect(() => {
    if (!pyodideManager.initialized && !pyodideStatus.loading) {
      pyodideManager.init({ preload: ['numpy', 'pandas', 'matplotlib', 'micropip'] }).catch(console.error);
    }
  }, []);

  const handleRun = async () => {
    running.value = true;
    output.value = [{ type: 'info', text: t('Запуск...'), timestamp: Date.now() }];
    try {
      const result = await pyodideManager.runCode(code.value);
      output.value = [
        ...result.lines.filter((l: any) => l.type === 'stdout').map((l: any) => ({ type: 'stdout' as const, text: l.text, timestamp: l.timestamp })),
        ...result.lines.filter((l: any) => l.type === 'stderr').map((l: any) => ({ type: 'stderr' as const, text: l.text, timestamp: l.timestamp })),
      ];
      if (result.error) {
        output.value = [...output.value, { type: 'error', text: result.error, timestamp: Date.now() }];
      }
      if (result.result !== undefined && result.result !== null) {
        output.value = [...output.value, { type: 'result', text: String(result.result), timestamp: Date.now() }];
      }
    } catch (err) {
      output.value = [{ type: 'error', text: err instanceof Error ? err.message : 'Помилка', timestamp: Date.now() }];
    } finally {
      running.value = false;
    }
  };

  const handleInterrupt = () => {
    pyodideManager.interrupt();
    running.value = false;
    output.value = [...output.value, { type: 'info', text: t('Перервано користувачем'), timestamp: Date.now() }];
  };

  const handleClearCode = () => {
    code.value = '';
  };

  const handleClearOutput = () => {
    output.value = [];
  };

  const handleCodeChange = (newCode: string) => {
    code.value = newCode;
  };

  const handleThemeChange = () => {
    // Theme is handled by MonacoEditor based on app theme
  };

  return (
    <div class="playground">
      <header class="page-header">
        <div>
          <h1 class="page-title">{t('Python майданчик')}</h1>
          <p class="page-subtitle">{t('Запускайте Python код прямо в браузері')}</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" onClick={handleClearCode} title={t('Очистити код')}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#delete" /></svg>
            <span class="btn-text">{t('Очистити')}</span>
          </button>
          <button class="btn btn-primary" onClick={running.value ? handleInterrupt : handleRun} disabled={!pyodideStatus.initialized}>
            {running.value ? (
              <>
                <span class="spinner" /> <span class="btn-text">{t('Перервати')}</span>
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#play_arrow" /></svg>
                <span class="btn-text">{t('Запустити')}</span>
              </>
            )}
          </button>
        </div>
      </header>

      <div class="playground-grid">
        <div class="editor-pane">
          <div class="editor-toolbar">
            <span class="editor-title">{t('Редактор')}</span>
            <div class="editor-status">
              <span class={`status-dot ${pyodideStatus.initialized ? 'ready' : ''}`} />
              <span>{pyodideStatus.initialized ? t('Готово') : pyodideStatus.loading ? t('Завантаження...') : t('Не завантажено')}</span>
              {pyodideStatus.error && (
                <span class="status-error" title={pyodideStatus.error}>
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><use href="/icons.svg#error" /></svg>
                </span>
              )}
            </div>
          </div>
          <MonacoEditor
            value={code.value}
            onChange={handleCodeChange}
            language="python"
            theme={rootStore.ui.value.theme === 'dark' ? 'vs-dark' : 'vs'}
            height="100%"
            minimap={false}
            fontSize={14}
            tabSize={4}
            wordWrap="on"
            automaticLayout={true}
            placeholder={t('Ваш Python код...')}
          />
        </div>

        <div class="output-pane">
          <div class="output-header">
            <span class="output-title">{t('Консоль')}</span>
            <div class="output-actions">
              <label class="toggle-switch" title={t('Автоскрол')}>
                <input type="checkbox" checked={showOutput.value} onChange={(e: Event) => { showOutput.value = (e.target as HTMLInputElement).checked; }} />
                <span class="slider" />
              </label>
              <button class="btn btn-ghost btn-sm" onClick={handleClearOutput} title={t('Очистити консоль')}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><use href="/icons.svg#delete" /></svg>
              </button>
            </div>
          </div>
          <div class="output-content" ref={(el: HTMLDivElement | null) => {
            if (el && showOutput.value && output.value.length > 0) {
              el.scrollTop = el.scrollHeight;
            }
          }}>
            {output.value.length === 0 ? (
              <div class="output-empty">
                <svg viewBox="0 0 24 24" width="48" height="48" aria-hidden="true" style={{opacity: 0.3}}>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" fill="currentColor" />
                </svg>
                <p>{t('Результати виконання коду з\'явлються тут')}</p>
              </div>
            ) : (
              <div class="output-lines">
                {output.value.map((line, index) => (
                  <div key={index} class={`output-line ${line.type}`}>
                    <span class="output-prefix">{getPrefix(line.type)}</span>
                    <span class="output-text">{line.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .playground {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .playground-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
          flex: 1;
          min-height: 0;
        }
        .editor-pane,
        .output-pane {
          display: flex;
          flex-direction: column;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .editor-toolbar,
        .output-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-tertiary);
          border-bottom: 1px solid var(--color-border);
        }
        .editor-title,
        .output-title {
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--color-text-secondary);
        }
        .editor-status {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--color-text-tertiary);
        }
        .status-dot.ready {
          background: var(--color-success);
        }
        .status-error {
          color: var(--color-error);
        }
        .output-actions {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .output-content {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-4);
        }
        .output-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          min-height: 200px;
          color: var(--color-text-tertiary);
          text-align: center;
          gap: var(--space-3);
        }
        .output-empty p {
          margin: 0;
          font-size: var(--font-size-sm);
        }
        .output-lines {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }
        .output-line {
          display: flex;
          gap: var(--space-2);
          padding: var(--space-1) var(--space-2);
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          border-radius: var(--radius-sm);
          word-break: break-word;
        }
        .output-line.stdout {
          color: var(--color-text-primary);
        }
        .output-line.stderr {
          color: var(--color-warning);
          background: rgba(245, 158, 11, 0.1);
        }
        .output-line.error {
          color: var(--color-error);
          background: rgba(239, 68, 68, 0.1);
        }
        .output-line.result {
          color: var(--color-success);
          font-weight: 500;
        }
        .output-line.info {
          color: var(--color-text-tertiary);
          font-style: italic;
        }
        .output-prefix {
          flex-shrink: 0;
          user-select: none;
        }
        .output-text {
          flex: 1;
          white-space: pre-wrap;
          word-break: break-word;
        }
        .btn-text {
          display: inline;
        }
        @media (max-width: 768px) {
          .playground-grid {
            grid-template-columns: 1fr;
          }
          .btn-text {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

// Type for output lines
interface OutputLine {
  type: 'stdout' | 'stderr' | 'result' | 'error' | 'info';
  text: string;
  timestamp: number;
}

function getPrefix(type: OutputLine['type']): string {
  switch (type) {
    case 'stdout': return '›';
    case 'stderr': return '⚠';
    case 'result': return '✓';
    case 'error': return '✗';
    case 'info': return 'ℹ';
    default: return '›';
  }
}

export default Playground;
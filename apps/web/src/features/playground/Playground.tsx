/** Python Playground - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n, rootStore } from '@python-copier/core';
import { pyodideManager } from '@python-copier/pyodide-bridge';

export function Playground() {
  const { t } = useI18n();
  const code = useSignal(`print("Привіт, python-copier v2! 🐍")\n\n# Спробуйте:\nimport numpy as np\narr = np.array([1, 2, 3])\nprint(arr * 2)`);
  const output = useSignal<string[]>([]);
  const running = useSignal(false);

  const handleRun = async () => {
    running.value = true;
    output.value = [`${t('Запуск...')}`];
    try {
      const result = await pyodideManager.runCode(code.value);
      output.value = [
        ...result.lines.filter((l: any) => l.type === 'stdout').map((l: any) => l.text),
        ...result.lines.filter((l: any) => l.type === 'stderr').map((l: any) => `⚠ ${l.text}`),
      ];
      if (result.error) {
        output.value = [...output.value, `❌ ${result.error}`];
      }
    } catch (err) {
      output.value = [`❌ ${err instanceof Error ? err.message : 'Помилка'}`];
    } finally {
      running.value = false;
    }
  };

  const handleClearCode = () => {
    code.value = '';
  };

  const handleClearOutput = () => {
    output.value = [];
  };

  const handleInput = (e: Event) => {
    const target = e.target as HTMLTextAreaElement;
    code.value = target.value;
  };

  const pyodideStatus = rootStore.pyodide.value;

  return (
    <div class="playground">
      <header class="page-header">
        <div>
          <h1 class="page-title">{t('Python майданчик')}</h1>
          <p class="page-subtitle">{t('Запускайте Python код прямо в браузері')}</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" onClick={handleClearCode}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#delete" /></svg>
            {t('Очистити')}
          </button>
          <button class="btn btn-primary" onClick={handleRun} disabled={running.value}>
            {running.value ? (
              <>
                <span class="spinner" /> {t('Запуск...')}
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#play_arrow" /></svg>
                {t('Запустити')}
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
              <span>{pyodideStatus.initialized ? t('Готово') : t('Завантаження...')}</span>
            </div>
          </div>
          <textarea
            class="editor-textarea"
            value={code.value}
            onInput={handleInput}
            spellcheck={false}
            placeholder={t('Ваш Python код...')}
            aria-label={t('Python код')}
          />
        </div>

        <div class="output-pane">
          <div class="output-header">
            <span class="output-title">{t('Консоль')}</span>
            <button class="btn btn-ghost btn-sm" onClick={handleClearOutput}>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><use href="/icons.svg#delete" /></svg>
              {t('Очистити')}
            </button>
          </div>
          <div class="output-content">
            {output.value.length === 0 ? (
              <div class="output-empty">
                <svg viewBox="0 0 24 24" width="48" height="48" aria-hidden="true" style={{opacity: 0.3}}>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" fill="currentColor" />
                </svg>
                <p>{t('Результати виконання коду з\'явлються тут')}</p>
              </div>
            ) : (
              <pre class="output-text">{output.value.join('\n')}</pre>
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
          gap: var(--space-1);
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
        .editor-textarea {
          flex: 1;
          padding: var(--space-4);
          background: var(--color-bg-primary);
          border: none;
          color: var(--color-text-primary);
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          resize: none;
          outline: none;
        }
        .editor-textarea::placeholder {
          color: var(--color-text-tertiary);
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
        .output-text {
          margin: 0;
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          white-space: pre-wrap;
          word-break: break-word;
        }

        @media (max-width: 768px) {
          .playground-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Playground;
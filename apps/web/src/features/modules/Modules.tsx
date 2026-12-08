/** Modules marketplace - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n } from '@python-copier/core';
import { rootStore } from '@python-copier/core';

export function Modules() {
  const { t } = useI18n();

  const categories = [
    { id: 'popular', title: t('Популярні'), icon: 'trending_up' },
    { id: 'data', title: t('Аналітика даних'), icon: 'analytics' },
    { id: 'science', title: t('Наука'), icon: 'science' },
    { id: 'web', title: t('Веб'), icon: 'web' },
    { id: 'text', title: t('Текст'), icon: 'text_fields' },
    { id: 'pypi', title: t('PyPI розширення'), icon: 'extension' },
  ];

  const popularModules = [
    { name: 'numpy', version: '1.26.0', desc: t('Математика та масиви'), installed: true },
    { name: 'pandas', version: '2.1.0', desc: t('Аналіз даних'), installed: true },
    { name: 'matplotlib', version: '3.8.0', desc: t('Графіки'), installed: true },
    { name: 'requests', version: '2.31.0', desc: t('HTTP клієнт'), installed: false },
    { name: 'pillow', version: '10.0.0', desc: t('Зображення'), installed: false },
    { name: 'sympy', version: '1.12', desc: t('Символьна математика'), installed: false },
  ];

  return (
    <div class="modules-page">
      <header class="page-header">
        <div>
          <h1 class="page-title">{t('Магазинчик модулів')}</h1>
          <p class="page-subtitle">{t('Pyodide пакети + PyPI розширення')}</p>
        </div>
        <div class="page-actions">
          <input type="search" class="form-input" placeholder={t('Пошук модулів...')} style={{ maxWidth: '300px' }} />
        </div>
      </header>

      <div class="modules-tabs">
        {categories.map((cat) => (
          <button class="tab" key={cat.id}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href={`/icons.svg#${cat.icon}`} /></svg>
            {cat.title}
          </button>
        ))}
      </div>

      <div class="modules-grid">
        {popularModules.map((mod) => (
          <div class="module-card" key={mod.name}>
            <div class="module-header">
              <h3 class="module-name">{mod.name}</h3>
              <span class="module-version">{mod.version}</span>
            </div>
            <p class="module-desc">{mod.desc}</p>
            <div class="module-actions">
              {mod.installed ? (
                <span class="badge badge-success">{t('Встановлено')}</span>
              ) : (
                <button class="btn btn-primary btn-sm">
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><use href="/icons.svg#download" /></svg>
                  {t('Встановити')}
                </button>
              )}
              <button class="btn btn-ghost btn-sm">
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><use href="/icons.svg#info" /></svg>
                {t('Деталі')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .modules-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .modules-tabs {
          display: flex;
          gap: var(--space-1);
          overflow-x: auto;
          padding-bottom: var(--space-2);
          margin-bottom: var(--space-4);
        }
        .tab {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--color-text-secondary);
          background: var(--color-bg-tertiary);
          border: none;
          border-radius: var(--radius-full);
          cursor: pointer;
          white-space: nowrap;
          transition: all var(--transition-fast);
        }
        .tab:hover {
          background: var(--color-border);
          color: var(--color-text-primary);
        }
        .tab.active {
          background: var(--color-primary);
          color: white;
        }
        .modules-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-4);
          flex: 1;
        }
        .module-card {
          display: flex;
          flex-direction: column;
          padding: var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
        }
        .module-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: var(--space-2);
        }
        .module-name {
          font-size: var(--font-size-lg);
          font-weight: 600;
          font-family: var(--font-family-mono);
          margin: 0;
        }
        .module-version {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
          background: var(--color-bg-tertiary);
          padding: var(--space-1) var(--space-2);
          border-radius: var(--radius-full);
        }
        .module-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-4);
          flex: 1;
        }
        .module-actions {
          display: flex;
          gap: var(--space-2);
        }
      `}</style>
    </div>
  );
}

export default Modules;
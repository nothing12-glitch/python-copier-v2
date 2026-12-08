/** Tasks page - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n } from '@python-copier/core';
import { rootStore } from '@python-copier/core';

export function Tasks() {
  const { t } = useI18n();

  const levels = [
    { id: 'basic', title: t('Основи'), count: 14, icon: 'looks_one', color: '#10b981' },
    { id: 'conditions', title: t('Умови та цикли'), count: 14, icon: 'looks_two', color: '#3b82f6' },
    { id: 'strings', title: t('Рядки та послідовності'), count: 14, icon: 'looks_3', color: '#8b5cf6' },
  ];

  return (
    <div class="tasks-page">
      <header class="page-header">
        <div>
          <h1 class="page-title">{t('Задачі з автоперевіркою')}</h1>
          <p class="page-subtitle">{t('42 задачі трьох рівнів складності')}</p>
        </div>
      </header>

      <div class="levels-grid">
        {levels.map((level) => (
          <a href={`/tasks/${level.id}`} class="level-card" key={level.id} style={{ '--level-color': level.color }}>
            <div class="level-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <use href={`/icons.svg#${level.icon}`} />
              </svg>
            </div>
            <h3 class="level-title">{level.title}</h3>
            <p class="level-count">{level.count} {t('задач')}</p>
            <div class="level-progress">
              <div class="progress-bar"><div class="progress-fill" style={{ width: '0%' }} /></div>
              <span>{t('Прогрес: 0%')}</span>
            </div>
          </a>
        ))}
      </div>

      <style jsx>{`
        .tasks-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .levels-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-4);
          flex: 1;
        }
        .level-card {
          display: flex;
          flex-direction: column;
          padding: var(--space-6);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          text-decoration: none;
          color: inherit;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
          position: relative;
          overflow: hidden;
        }
        .level-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--level-color);
        }
        .level-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--level-color);
        }
        .level-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          background: var(--color-bg-tertiary);
          color: var(--level-color);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-4);
        }
        .level-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-1);
        }
        .level-count {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin: 0 0 var(--space-4);
        }
        .level-progress {
          margin-top: auto;
        }
        .progress-bar {
          height: 6px;
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: var(--space-2);
        }
        .progress-fill {
          height: 100%;
          background: var(--level-color);
          border-radius: var(--radius-full);
          transition: width 0.3s ease;
        }
        .level-progress > span {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
      `}</style>
    </div>
  );
}

export default Tasks;
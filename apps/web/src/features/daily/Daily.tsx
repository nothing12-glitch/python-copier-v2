/** Daily challenge page - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n } from '@python-copier/core';
import { rootStore } from '@python-copier/core';

export function Daily() {
  const { t } = useI18n();

  return (
    <div class="daily-page">
      <header class="page-header">
        <div>
          <h1 class="page-title">{t('Щоденний виклик')}</h1>
          <p class="page-subtitle">{t('Нове завдання кожного дня')}</p>
        </div>
      </header>

      <div class="daily-card">
        <div class="daily-header">
          <div class="daily-date">
            <span class="day-number">15</span>
            <span class="day-name">{t('Грудня')}</span>
          </div>
          <div class="daily-streak">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="/icons.svg#local_fire_department" /></svg>
            <span>7 {t('днів поспіль')}</span>
          </div>
        </div>

        <h2 class="daily-title">{t('Завдання: Фібоначчі')}</h2>
        <p class="daily-desc">{t('Напишіть функцію, що повертає n-те число Фібоначчі')}</p>

        <div class="daily-actions">
          <a href="/tasks/daily/fibonacci" class="btn btn-primary btn-lg">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="/icons.svg#play_arrow" /></svg>
            {t('Розв\'язати')}
          </a>
        </div>

        <div class="daily-leaderboard">
          <h3>{t('Лідери сьогодні')}</h3>
          <ol class="leaderboard-list">
            <li><span>1.</span> <span>@python_master</span> <span>45 XP</span></li>
            <li><span>2.</span> <span>@code_ninja</span> <span>42 XP</span></li>
            <li><span>3.</span> <span>@learner_ua</span> <span>38 XP</span></li>
          </ol>
        </div>
      </div>

      <style jsx>{`
        .daily-page {
          display: flex;
          flex-direction: column;
          height: 100%;
          max-width: 600px;
          margin: 0 auto;
          width: 100%;
        }
        .daily-card {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .daily-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-6);
        }
        .daily-date {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .day-number {
          font-size: 4rem;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1;
        }
        .day-name {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
        }
        .daily-streak {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--color-warning-light, #fef3c7);
          color: var(--color-warning);
          border-radius: var(--radius-full);
          font-weight: 500;
        }
        .daily-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin: 0 0 var(--space-2);
        }
        .daily-desc {
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-6);
          line-height: var(--line-height-relaxed);
        }
        .daily-actions {
          margin-bottom: var(--space-8);
        }
        .daily-leaderboard h3 {
          font-size: var(--font-size-lg);
          margin: 0 0 var(--space-4);
        }
        .leaderboard-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .leaderboard-list li {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-md);
        }
        .leaderboard-list li span:first-child {
          font-weight: 600;
          color: var(--color-primary);
          min-width: 32px;
        }
        .leaderboard-list li span:nth-child(2) {
          flex: 1;
        }
        .leaderboard-list li span:last-child {
          font-weight: 500;
          color: var(--color-text-secondary);
        }
      `}</style>
    </div>
  );
}

export default Daily;
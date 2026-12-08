/** Tools page - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n } from '@python-copier/core';
import { rootStore } from '@python-copier/core';

export function Tools() {
  const { t } = useI18n();

  const tools = [
    { id: 'calculator', title: t('Калькулятор'), icon: 'calculate', desc: t('Науковий калькулятор з історією') },
    { id: 'converter', title: t('Конвертер величин'), icon: 'swap_horiz', desc: t('Довжина, вага, температура, тощо') },
    { id: 'random', title: t('Випадкові числа'), icon: 'casino', desc: t('Генератор випадкових чисел і вибор') },
    { id: 'password', title: t('Генератор паролів'), icon: 'vpn_key', desc: t('Безпечні паролі з налаштуваннями') },
    { id: 'pomodoro', title: t('Помідоро-таймер'), icon: 'timer', desc: t('Фокус-таймер з налаштуваннями') },
  ];

  return (
    <div class="tools-page">
      <header class="page-header">
        <h1 class="page-title">{t('Інструменти')}</h1>
        <p class="page-subtitle">{t('Корисні утиліти для щоденного використання')}</p>
      </header>

      <div class="tools-grid">
        {tools.map((tool) => (
          <a href={`/tools/${tool.id}`} class="tool-card" key={tool.id}>
            <div class="tool-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <use href={`/icons.svg#${tool.icon}`} />
              </svg>
            </div>
            <h3 class="tool-title">{tool.title}</h3>
            <p class="tool-desc">{tool.desc}</p>
          </a>
        ))}
      </div>

      <style jsx>{`
        .tools-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .tools-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-4);
          flex: 1;
        }
        .tool-card {
          display: flex;
          flex-direction: column;
          padding: var(--space-6);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          text-decoration: none;
          color: inherit;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
        }
        .tool-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-primary);
        }
        .tool-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          background: var(--color-primary-light);
          color: var(--color-primary);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-4);
        }
        .tool-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-2);
        }
        .tool-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin: 0;
          flex: 1;
        }
      `}</style>
    </div>
  );
}

export default Tools;
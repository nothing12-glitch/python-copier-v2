/** Help page - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n } from '@python-copier/core';
import { rootStore } from '@python-copier/core';

export function Help() {
  const { t } = useI18n();

  const faqs = [
    {
      q: t('Чому перший запуск Python триває довго?'),
      a: t('При першому запуску завантажується Pyodide (CPython у WebAssembly) — це ~6-10 МБ. Після завантаження він кешується, і наступні запуски миттєві.'),
    },
    {
      q: t('Де знайти модулі для Python?'),
      a: t('Розділ «Магазинчик модулів» — там усі Pyodide-пакети та 33+ перевірені PyPI-розширення. Можна встановити в один клік.'),
    },
    {
      q: t('Як змінити мову інтерфейсу?'),
      a: t('Налаштування → Загальні → Мова. Або використовуйте глобальний пошук (/) і введіть назву мови.'),
    },
    {
      q: t('Як почати навчання заново?'),
      a: t('Налаштування → Дані → Очистити всі дані (але це видалить і прогрес уграх). Або створіть новий профіль.'),
    },
  ];

  const shortcuts = [
    { keys: ['Ctrl', 'Enter'], action: t('Запустити код') },
    { keys: ['Ctrl', 'S'], action: t('Зберегти програму') },
    { keys: ['Ctrl', '/'], action: t('Коментувати/розкоментувати рядок') },
    { keys: ['Ctrl', 'Shift', 'F'], action: t('Режим фокусу') },
    { keys: ['/'], action: t('Глобальний пошук') },
    { keys: ['Esc'], action: t('Закрити модалки / вихід з фокусу') },
  ];

  return (
    <div class="help-page">
      <header class="page-header">
        <h1 class="page-title">{t('Допомога')}</h1>
        <p class="page-subtitle">{t('Відповіді на популярні запитання')}</p>
      </header>

      <section class="help-section">
        <h2>{t('Поширені запитання')}</h2>
        <div class="faq-list">
          {faqs.map((faq, i) => (
            <details class="faq-item" key={i}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section class="help-section">
        <h2>{t('Клавіатурні скорочення')}</h2>
        <div class="shortcuts-grid">
          {shortcuts.map((sc) => (
            <div class="shortcut-item" key={sc.action}>
              <kbd class="shortcut-keys">
                {sc.keys.map((k, i) => (
                  <span key={i}>
                    {k}
                    {i < sc.keys.length - 1 && <span class="kbd-sep">+</span>}
                  </span>
                ))}
              </kbd>
              <span>{sc.action}</span>
            </div>
          ))}
        </div>
      </section>

      <section class="help-section">
        <h2>{t('Корисні посилання')}</h2>
        <ul class="links-list">
          <li><a href="https://github.com/nothing12-glitch/python-copier" target="_blank" rel="noopener">GitHub репозиторій</a></li>
          <li><a href="https://pyodide.org/" target="_blank" rel="noopener">Pyodide документація</a></li>
          <li><a href="https://github.com/nothing12-glitch/python-copier/issues" target="_blank" rel="noopener">Повідомити про помилку</a></li>
          <li><a href="/feedback">Відгуки та пропозиції</a></li>
        </ul>
      </section>

      <style jsx>{`
        .help-page {
          display: flex;
          flex-direction: column;
          height: 100%;
          max-width: 800px;
          margin: 0 auto;
          width: 100%;
        }
        .help-section {
          margin-bottom: var(--space-8);
        }
        .help-section h2 {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-4);
          padding-bottom: var(--space-2);
          border-bottom: 1px solid var(--color-border);
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .faq-item {
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        .faq-item summary {
          padding: var(--space-4);
          font-weight: 500;
          cursor: pointer;
          list-style: none;
        }
        .faq-item summary::-webkit-details-marker {
          display: none;
        }
        .faq-item summary::after {
          content: '';
          display: inline-block;
          width: 0;
          height: 0;
          margin-left: var(--space-2);
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 6px solid var(--color-text-tertiary);
          transition: transform var(--transition-fast);
        }
        .faq-item[open] summary::after {
          transform: rotate(180deg);
        }
        .faq-item p {
          padding: 0 var(--space-4) var(--space-4);
          margin: 0;
          color: var(--color-text-secondary);
          line-height: var(--line-height-relaxed);
        }
        .shortcuts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-3);
        }
        .shortcut-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
        }
        .shortcut-keys {
          display: inline-flex;
          align-items: center;
          gap: var(--space-1);
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
        }
        .shortcut-keys kbd {
          background: var(--color-bg-tertiary);
          padding: var(--space-1) var(--space-2);
          border-radius: var(--radius-sm);
          border: 1px solid var(--color-border);
        }
        .kbd-sep {
          color: var(--color-text-tertiary);
        }
        .links-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .links-list a {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          text-decoration: none;
          transition: all var(--transition-fast);
        }
        .links-list a:hover {
          border-color: var(--color-primary);
          background: var(--color-primary-light);
        }
      `}</style>
    </div>
  );
}

export default Help;
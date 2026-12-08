/** Settings page - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n, ui, rootStore } from '@python-copier/core';

export function Settings() {
  const { t, locale, setLocale } = useI18n();

  const sections = [
    { id: 'general', title: t('Загальні'), icon: 'settings' },
    { id: 'appearance', title: t('Вигляд'), icon: 'palette' },
    { id: 'editor', title: t('Редактор'), icon: 'code' },
    { id: 'python', title: t('Python'), icon: 'terminal' },
    { id: 'games', title: t('Ігри'), icon: 'sports_esports' },
    { id: 'account', title: t('Акаунт'), icon: 'person' },
    { id: 'data', title: t('Дані'), icon: 'storage' },
    { id: 'about', title: t('Про додаток'), icon: 'info' },
  ];

  return (
    <div class="settings-page">
      <header class="page-header">
        <h1 class="page-title">{t('Налаштування')}</h1>
      </header>

      <div class="settings-layout">
        <nav class="settings-nav" aria-label={t('Розділи налаштувань')}>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} class="settings-nav-link">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <use href={`/icons.svg#${section.icon}`} />
                  </svg>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div class="settings-content">
          {/* General */}
          <section id="general" class="settings-section">
            <h2>{t('Загальні')}</h2>
            <div class="setting-group">
              <label class="setting-item">
                <div class="setting-info">
                  <span class="setting-label">{t('Мова')}</span>
                  <span class="setting-desc">{t('Мова інтерфейсу')}</span>
                </div>
                <select class="form-select" value={locale} onChange={(e: Event) => {
                  const target = e.target as HTMLSelectElement;
                  setLocale(target.value);
                }}>
                  <option value="uk">Українська</option>
                  <option value="en">English</option>
                  <option value="tr">Türkçe</option>
                  <option value="de">Deutsch</option>
                  <option value="pl">Polski</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="it">Italiano</option>
                  <option value="pt">Português</option>
                  <option value="nl">Nederlands</option>
                  <option value="sv">Svenska</option>
                  <option value="cs">Čeština</option>
                  <option value="hu">Magyar</option>
                  <option value="ro">Română</option>
                  <option value="el">Ελληνικά</option>
                  <option value="id">Bahasa Indonesia</option>
                  <option value="hi">हिन्दी</option>
                  <option value="zh">中文</option>
                  <option value="ja">日本語</option>
                  <option value="ko">한국어</option>
                </select>
              </label>

              <label class="setting-item">
                <div class="setting-info">
                  <span class="setting-label">{t('Тема')}</span>
                  <span class="setting-desc">{t('Кользова схема інтерфейсу')}</span>
                </div>
                <div class="theme-options">
                  {['auto', 'light', 'dark'].map((theme) => (
                    <label key={theme} class={`theme-option ${ui.value.theme === theme ? 'active' : ''}`}>
                      <input type="radio" name="theme" value={theme} checked={ui.value.theme === theme} onChange={() => ui.value.setTheme(theme as any)} />
                      <span class="theme-option-content">
                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                          <use href={`/icons.svg#{theme === 'auto' ? 'brightness_auto' : theme === 'light' ? 'light_mode' : 'dark_mode'}`} />
                        </svg>
                        <span>{t(theme === 'auto' ? 'Авто' : theme === 'light' ? 'Світла' : 'Темна')}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </label>

              <label class="setting-item">
                <div class="setting-info">
                  <span class="setting-label">{t('Режим фокусу')}</span>
                  <span class="setting-desc">{t('Приховує бокове меню та верхню панель (Ctrl+Shift+F)')}</span>
                </div>
                <button class="btn btn-secondary" onClick={() => ui.value.toggleFocusMode()}>
                  {ui.value.focusMode ? t('Увімкнено') : t('Увімкнути')}
                </button>
              </label>
            </div>
          </section>

          {/* Appearance */}
          <section id="appearance" class="settings-section">
            <h2>{t('Вигляд')}</h2>
            <div class="setting-group">
              <p class="setting-placeholder">{t('Налаштування вигляду (акценти, анімації, скляний ефект) будуть додані пізніше')}</p>
            </div>
          </section>

          {/* Editor */}
          <section id="editor" class="settings-section">
            <h2>{t('Редактор')}</h2>
            <div class="setting-group">
              <p class="setting-placeholder">{t('Налаштування редактора (табуляція, автодоповнення, лінії) будуть додані пізніше')}</p>
            </div>
          </section>

          {/* Python */}
          <section id="python" class="settings-section">
            <h2>{t('Python')}</h2>
            <div class="setting-group">
              <p class="setting-placeholder">{t('Налаштування Pyodide (автозавантаження пакетів, ліміти) будуть додані пізніше')}</p>
            </div>
          </section>

          {/* Games */}
          <section id="games" class="settings-section">
            <h2>{t('Ігри')}</h2>
            <div class="setting-group">
              <p class="setting-placeholder">{t('Налаштування ігор (швидкість, складність, розміри) будуть додані пізніше')}</p>
            </div>
          </section>

          {/* Account */}
          <section id="account" class="settings-section">
            <h2>{t('Акаунт')}</h2>
            <div class="setting-group">
              {rootStore.auth.value.isLoggedIn ? (
                <div class="account-info">
                  <p>{t('Ви увійшли як')} <strong>{rootStore.auth.value.user?.displayName}</strong> (@{rootStore.auth.value.user?.handle})</p>
                  <p>{rootStore.auth.value.user?.isCloud ? t('Хмарний акаунт') : t('Локальний акаунт')}</p>
                  <button class="btn btn-danger" onClick={() => rootStore.auth.value.logout()}>
                    {t('Вийти')}
                  </button>
                </div>
              ) : (
                <p>{t('Ви не увійшли')}</p>
              )}
            </div>
          </section>

          {/* Data */}
          <section id="data" class="settings-section">
            <h2>{t('Дані')}</h2>
            <div class="setting-group">
              <button class="btn btn-secondary" onClick={() => { /* TODO */ }}>
                {t('Експорт даних')}
              </button>
              <button class="btn btn-secondary" onClick={() => { /* TODO */ }}>
                {t('Імпорт даних')}
              </button>
              <button class="btn btn-danger" onClick={() => { /* TODO */ }}>
                {t('Очистити всі дані')}
              </button>
            </div>
          </section>

          {/* About */}
          <section id="about" class="settings-section">
            <h2>{t('Про додаток')}</h2>
            <div class="about-info">
              <p><strong>python-copier v2.0.0-dev</strong></p>
              <p>{t('Навчальний майданчик: Python, ігри, інструменти')}</p>
              <p>{t('Ліцензія: MIT')}</p>
              <p>
                <a href="https://github.com/nothing12-glitch/python-copier" target="_blank" rel="noopener">
                  GitHub
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>

      <style jsx>{`
        .settings-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .settings-layout {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: var(--space-6);
          flex: 1;
        }
        .settings-nav ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .settings-nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          color: var(--color-text-secondary);
          text-decoration: none;
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }
        .settings-nav-link:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .settings-nav-link.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
          font-weight: 500;
        }
        .settings-content {
          max-width: 800px;
        }
        .settings-section {
          margin-bottom: var(--space-8);
          padding-bottom: var(--space-6);
          border-bottom: 1px solid var(--color-border);
        }
        .settings-section:last-child {
          border-bottom: none;
        }
        .settings-section h2 {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-4);
        }
        .setting-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }
        .setting-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-4);
          flex-wrap: wrap;
        }
        .setting-info {
          flex: 1;
          min-width: 200px;
        }
        .setting-label {
          display: block;
          font-weight: 500;
          margin-bottom: var(--space-1);
        }
        .setting-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }
        .theme-options {
          display: flex;
          gap: var(--space-2);
        }
        .theme-option {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--color-bg-tertiary);
          border: 2px solid transparent;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .theme-option:hover {
          background: var(--color-border);
        }
        .theme-option.active {
          border-color: var(--color-primary);
          background: var(--color-primary-light);
        }
        .theme-option input {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }
        .theme-option-content {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .setting-placeholder {
          color: var(--color-text-tertiary);
          font-style: italic;
        }
        .account-info {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .account-info p {
          margin: 0;
        }
        .about-info p {
          margin: var(--space-2) 0;
        }

        @media (max-width: 768px) {
          .settings-layout {
            grid-template-columns: 1fr;
          }
          .settings-nav {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default Settings;
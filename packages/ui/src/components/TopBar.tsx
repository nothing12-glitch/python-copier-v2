/** Top bar with search, language, theme, user menu */

import { useSignal } from '@preact/signals';
import { rootStore, ui, eventBus, useI18n } from '@python-copier/core';
import type { Router } from '@python-copier/core';

interface TopBarProps {
  router?: Router;
}

export function TopBar(props: TopBarProps) {
  const { t, locale, setLocale } = useI18n();
  const router = props.router;
  const searchOpen = useSignal(false);
  const searchQuery = useSignal('');
  const langMenuOpen = useSignal(false);
  const themeMenuOpen = useSignal(false);
  const userMenuOpen = useSignal(false);

  const languages = [
    { code: 'uk', name: 'English', native: 'Українська' },
    { code: 'en', name: 'English', native: 'English' },
    { code: 'tr', name: 'Turkish', native: 'Türkçe' },
    { code: 'de', name: 'German', native: 'Deutsch' },
    { code: 'pl', name: 'Polish', native: 'Polski' },
    { code: 'es', name: 'Spanish', native: 'Español' },
    { code: 'fr', name: 'French', native: 'Français' },
    { code: 'it', name: 'Italian', native: 'Italiano' },
    { code: 'pt', name: 'Portuguese', native: 'Português' },
    { code: 'nl', name: 'Dutch', native: 'Nederlands' },
    { code: 'sv', name: 'Swedish', native: 'Svenska' },
    { code: 'cs', name: 'Czech', native: 'Čeština' },
    { code: 'hu', name: 'Hungarian', native: 'Magyar' },
    { code: 'ro', name: 'Romanian', native: 'Română' },
    { code: 'el', name: 'Greek', native: 'Ελληνικά' },
    { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'zh', name: 'Chinese', native: '中文' },
    { code: 'ja', name: 'Japanese', native: '日本語' },
    { code: 'ko', name: 'Korean', native: '한국어' },
  ];

  const themes: Array<{ value: 'auto' | 'light' | 'dark'; label: string; icon: string }> = [
    { value: 'auto', label: t('Авто'), icon: 'brightness_auto' },
    { value: 'light', label: t('Світла'), icon: 'light_mode' },
    { value: 'dark', label: t('Темна'), icon: 'dark_mode' },
  ];

  const handleSearch = (e: Event) => {
    e.preventDefault();
    const query = searchQuery.value.trim();
    if (query) {
      // TODO: Implement global search
      eventBus.emit('toast:show', {
        type: 'info',
        title: t('Пошук'),
        message: t('Глобальний пошук: {query}', { query }),
      } as any);
    }
    searchOpen.value = false;
  };

  const toggleTheme = (theme: 'auto' | 'light' | 'dark') => {
    ui.value.setTheme(theme);
    themeMenuOpen.value = false;
  };

  const handleLanguageChange = (lang: string) => {
    setLocale(lang);
    langMenuOpen.value = false;
  };

  const handleLogin = () => {
    rootStore.auth.value.loginWithGitHub?.(window.location.pathname);
  };

  const handleLogout = () => {
    rootStore.auth.value.logout();
    userMenuOpen.value = false;
    router?.navigate('/');
  };

  // Close menus on outside click
  const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && !target.closest('.top-bar')) {
      searchOpen.value = false;
      langMenuOpen.value = false;
      themeMenuOpen.value = false;
      userMenuOpen.value = false;
    }
  };

  return (
    <header class="top-bar" onClick={handleClickOutside}>
      <div class="top-bar-left">
        <button
          class="menu-toggle"
          onClick={() => ui.value.toggleSidebar()}
          aria-label={t('Меню')}
          aria-expanded={ui.value.sidebarOpen}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>

        <form class="search-form" onSubmit={handleSearch}>
          <label class="search-wrapper">
            <svg class="search-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2" fill="none" />
              <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <input
              type="search"
              class="search-input"
              placeholder={t('Пошук... (/)')}
              value={searchQuery.value}
              onInput={(e) => { searchQuery.value = (e.target as HTMLInputElement).value; }}
              onFocus={() => searchOpen.value = true}
              aria-label={t('Пошук')}
              autoComplete="off"
            />
            {searchOpen.value && searchQuery.value && (
              <button type="button" class="search-clear" onClick={() => searchQuery.value = ''} aria-label={t('Очистити')}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                </svg>
              </button>
            )}
          </label>
        </form>
      </div>

      <div class="top-bar-center">
        <h1 class="page-title">{t('python-copier')}</h1>
      </div>

      <div class="top-bar-right">
        <div class="top-bar-actions">
          {/* Theme */}
          <div class="dropdown">
            <button
              class="icon-btn"
              onClick={() => themeMenuOpen.value = !themeMenuOpen.value}
              aria-label={t('Тема')}
              aria-expanded={themeMenuOpen.value}
              aria-haspopup="true"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2" fill="none" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
            {themeMenuOpen.value && (
              <div class="dropdown-menu" role="menu">
                {themes.map((theme) => (
                  <button
                    key={theme.value}
                    class={`dropdown-item ${ui.value.theme === theme.value ? 'active' : ''}`}
                    role="menuitemradio"
                    aria-checked={ui.value.theme === theme.value}
                    onClick={() => toggleTheme(theme.value)}
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                      <use href={`/icons.svg#${theme.icon}`} />
                    </svg>
                    <span>{theme.label}</span>
                    {ui.value.theme === theme.value && (
                      <svg viewBox="0 0 24 24" width="18" height="18" class="check-icon" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language */}
          <div class="dropdown">
            <button
              class="icon-btn"
              onClick={() => langMenuOpen.value = !langMenuOpen.value}
              aria-label={t('Мова')}
              aria-expanded={langMenuOpen.value}
              aria-haspopup="true"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" fill="currentColor" />
              </svg>
            </button>
            {langMenuOpen.value && (
              <div class="dropdown-menu dropdown-menu-lg" role="menu">
                <input
                  type="search"
                  class="dropdown-search"
                  placeholder={t('Пошук мови...')}
                  onInput={(e) => {
                    // Filter logic would go here
                  }}
                  aria-label={t('Пошук мови')}
                />
                <div class="dropdown-divider" />
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    class={`dropdown-item ${locale === lang.code ? 'active' : ''}`}
                    role="menuitemradio"
                    aria-checked={locale === lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                  >
                    <span class="lang-name">{lang.native}</span>
                    <span class="lang-code">{lang.name}</span>
                    {locale === lang.code && (
                      <svg viewBox="0 0 24 24" width="18" height="18" class="check-icon" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Focus mode */}
          <button
            class="icon-btn"
            onClick={() => ui.value.toggleFocusMode()}
            aria-label={t('Режим фокусу')}
            aria-pressed={ui.value.focusMode}
            title={ui.value.focusMode ? t('Вихід з режиму фокусу (Esc)') : t('Режим фокусу (Ctrl+Shift+F)')}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 1.1-.9 2-2 2H8c0-2.21 1.79-4 4-4z" fill="currentColor" />
            </svg>
          </button>

          {/* User menu */}
          <div class="dropdown">
            <button
              class="icon-btn user-btn"
              onClick={() => userMenuOpen.value = !userMenuOpen.value}
              aria-label={rootStore.auth.value.isLoggedIn ? t('Меню користувача') : t('Увійти')}
              aria-expanded={userMenuOpen.value}
              aria-haspopup="true"
            >
              {rootStore.auth.value.isLoggedIn ? (
                <img src={rootStore.auth.value.user?.avatar || '/default-avatar.svg'} alt="" class="user-avatar-top" />
              ) : (
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor" />
                </svg>
              )}
            </button>
            {userMenuOpen.value && (
              <div class="dropdown-menu dropdown-menu-user" role="menu">
                {rootStore.auth.value.isLoggedIn ? (
                  <>
                    <div class="dropdown-user-info">
                      <img src={rootStore.auth.value.user?.avatar || '/default-avatar.svg'} alt="" class="dropdown-avatar" />
                      <div class="dropdown-user-details">
                        <span class="dropdown-user-name">{rootStore.auth.value.user?.displayName}</span>
                        <span class="dropdown-user-handle">@{rootStore.auth.value.user?.handle}</span>
                      </div>
                    </div>
                    <div class="dropdown-divider" />
                    <button class="dropdown-item" role="menuitem" onClick={() => router?.navigate('/profile')}>
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#person" /></svg>
                      <span>{t('Профіль')}</span>
                    </button>
                    <button class="dropdown-item" role="menuitem" onClick={() => router?.navigate('/settings')}>
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#settings" /></svg>
                      <span>{t('Налаштування')}</span>
                    </button>
                    <button class="dropdown-item" role="menuitem" onClick={() => router?.navigate('/achievements')}>
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#emoji_events" /></svg>
                      <span>{t('Досягнення')}</span>
                    </button>
                    <div class="dropdown-divider" />
                    <button class="dropdown-item danger" role="menuitem" onClick={handleLogout}>
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#logout" /></svg>
                      <span>{t('Вийти')}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div class="dropdown-guest">
                      <p>{t('Увійдіть, щоб синхронізувати прогрес')}</p>
                      <button class="btn btn-primary btn-block" onClick={handleLogin}>
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#login" /></svg>
                        <span>{t('Увійти через GitHub')}</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: var(--top-bar-height, 56px);
          padding: 0 var(--space-4);
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 50;
          gap: var(--space-4);
        }
        .top-bar-left,
        .top-bar-right {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .top-bar-center {
          flex: 1;
          display: flex;
          justify-content: center;
        }
        .page-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--color-text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .menu-toggle {
          display: none;
          padding: var(--space-2);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
        }
        .menu-toggle:hover {
          background: var(--color-bg-tertiary);
        }
        .search-form {
          flex: 1;
          max-width: 400px;
        }
        .search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          width: 100%;
        }
        .search-icon {
          position: absolute;
          left: var(--space-3);
          color: var(--color-text-tertiary);
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          padding: var(--space-2) var(--space-3) var(--space-2) var(--space-10);
          background: var(--color-bg-tertiary);
          border: 1px solid transparent;
          border-radius: var(--radius-full);
          color: var(--color-text-primary);
          font-size: var(--font-size-sm);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .search-input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px var(--color-primary-light);
        }
        .search-clear {
          position: absolute;
          right: var(--space-2);
          padding: var(--space-1);
          background: transparent;
          border: none;
          color: var(--color-text-tertiary);
          cursor: pointer;
          border-radius: var(--radius-full);
        }
        .search-clear:hover {
          background: var(--color-bg-secondary);
          color: var(--color-text-primary);
        }
        .top-bar-actions {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }
        .icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .icon-btn:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .user-btn {
          padding: 2px;
        }
        .user-avatar-top {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        .dropdown {
          position: relative;
        }
        .dropdown-menu {
          position: absolute;
          top: calc(100% + var(--space-2));
          right: 0;
          min-width: 200px;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          padding: var(--space-2);
          z-index: 100;
          animation: dropdown-in 0.15s ease;
        }
        @keyframes dropdown-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dropdown-menu-lg {
          min-width: 280px;
          max-height: 400px;
          overflow-y: auto;
        }
        .dropdown-search {
          width: 100%;
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-tertiary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          font-size: var(--font-size-sm);
          margin-bottom: var(--space-2);
        }
        .dropdown-divider {
          height: 1px;
          background: var(--color-border);
          margin: var(--space-2) 0;
        }
        .dropdown-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: var(--space-2) var(--space-3);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          font-size: var(--font-size-sm);
          cursor: pointer;
          text-align: left;
          gap: var(--space-3);
        }
        .dropdown-item:hover {
          background: var(--color-bg-tertiary);
        }
        .dropdown-item.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
          font-weight: 500;
        }
        .dropdown-item.danger {
          color: var(--color-error);
        }
        .dropdown-item.danger:hover {
          background: var(--color-error-light);
        }
        .check-icon {
          color: var(--color-primary);
          flex-shrink: 0;
        }
        .lang-name {
          flex: 1;
          text-align: left;
        }
        .lang-code {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
        .dropdown-user-info {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-2);
        }
        .dropdown-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover.
        }
        .dropdown-user-details {
          display: flex;
          flex-direction: column;
        }
        .dropdown-user-name {
          font-weight: 500;
        }
        .dropdown-user-handle {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
        .dropdown-guest {
          padding: var(--space-4);
          text-align: center.
        }
        .dropdown-guest p {
          margin: 0 0 var(--space-3);
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary).
        }
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          border: none;
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s.
        }
        .btn-primary {
          background: var(--color-primary);
          color: white.
        }
        .btn-primary:hover {
          background: var(--color-primary-dark).
        }
        .btn-block {
          width: 100%.
        }
        @media (max-width: 768px) {
          .menu-toggle {
            display: flex.
          }
          .page-title {
            display: none.
          }
          .search-form {
            max-width: 200px.
          }
        }
      `}</style>
    </header>
  );
}

export default TopBar;
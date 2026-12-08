/** Root application component */

import { useEffect } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { Switch, Route, useLocation } from 'wouter';
import { rootStore, ui, useI18n, eventBus, router } from '@python-copier/core';
import { NAV_ITEMS } from '@python-copier/ui/constants/navigation';
import { Sidebar, TopBar, ToastContainer, FocusModeIndicator } from '@python-copier/ui';
import { kernel } from './kernel/kernel';
import './styles/app.css';

export function App() {
  const { t } = useI18n();
  const [location] = useLocation();
  const isFocusMode = useSignal(ui.value.focusMode);
  const routes = router.getRoutes();

  useEffect(() => {
    isFocusMode.value = ui.value.focusMode;
  }, []);

  // Handle focus mode toggle
  const toggleFocusMode = () => {
    ui.value.toggleFocusMode();
    isFocusMode.value = ui.value.focusMode;
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Shift+F for focus mode
      if (e.ctrlKey && e.shiftKey && e.key === 'F') {
        e.preventDefault();
        toggleFocusMode();
      }
      // Escape to exit focus mode
      if (e.key === 'Escape' && isFocusMode.value) {
        toggleFocusMode();
      }
      // Ctrl+K for command palette (future)
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        eventBus.emit('toast:show', {
          type: 'info',
          title: 'Команди',
          message: 'Палитра команд скоро буде доступна',
        } as any);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div class={`app ${isFocusMode.value ? 'focus-mode' : ''} ${ui.value.sidebarOpen ? '' : 'sidebar-collapsed'}`}>
      <Sidebar navItems={NAV_ITEMS} />
      <main class="main-content" role="main">
        <TopBar />
        <div class="page-container">
          <Switch>
            {routes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                component={async () => {
                  const mod = await route.component();
                  return <mod.default />;
                }}
              />
            ))}
            <Route path="*">
              <div class="not-found">
                <h1>404</h1>
                <p>{t('Сторінку не знайдено')}</p>
              </div>
            </Route>
          </Switch>
        </div>
        <FocusModeIndicator visible={isFocusMode.value} onClose={toggleFocusMode} />
      </main>
      <ToastContainer />
      <style jsx>{`
        .app {
          display: flex;
          min-height: 100vh;
          background: var(--color-bg-primary);
          color: var(--color-text-primary);
          transition: background 0.3s, color 0.3s;
        }
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .page-container {
          flex: 1;
          padding: var(--space-4);
          max-width: 100%;
          overflow-x: hidden;
        }
        .sidebar-collapsed .sidebar {
          width: var(--sidebar-collapsed-width);
        }
        .focus-mode .sidebar,
        .focus-mode .top-bar {
          display: none;
        }
        .focus-mode .main-content {
          padding: var(--space-6);
        }
        .not-found {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 300px;
          text-align: center;
          color: var(--color-text-secondary);
        }
        .not-found h1 {
          font-size: var(--font-size-4xl);
          margin: 0 0 var(--space-4);
          color: var(--color-text-tertiary);
        }
      `}</style>
    </div>
  );
}

export default App;
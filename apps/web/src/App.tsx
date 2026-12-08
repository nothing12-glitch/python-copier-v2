/** Root application component */

import { useEffect } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { Switch, Route, Link, useLocation } from 'wouter';
import { rootStore, ui, useI18n, eventBus } from '@python-copier/core';
import { NAV_ITEMS } from '@python-copier/ui/constants/navigation';
import { Sidebar, TopBar, ToastContainer, FocusModeIndicator } from '@python-copier/ui';
import './styles/app.css';

export function App() {
  const { t } = useI18n();
  const [location] = useLocation();
  const isFocusMode = useSignal(ui.value.focusMode);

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
            {NAV_ITEMS.map((item) => (
              <Route
                key={item.id}
                path={item.path}
                component={async () => {
                  // Dynamic imports for feature modules
                  const featureName = item.id;
                  try {
                    const mod = await import(`../features/${featureName}/${featureName}`);
                    return <mod.default />;
                  } catch {
                    return <div>Feature not implemented yet</div>;
                  }
                }}
              />
            ))}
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
      `}</style>
    </div>
  );
}

export default App;
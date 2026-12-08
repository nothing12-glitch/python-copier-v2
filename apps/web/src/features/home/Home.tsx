/** Home page */

import { useSignal } from '@preact/signals';
import { rootStore, useI18n } from '@python-copier/core';
import { NAV_ITEMS } from '@python-copier/ui/constants/navigation';

export function Home() {
  const { t } = useI18n();
  const isLoggedIn = rootStore.auth.value.isLoggedIn;

  const features = [
    { icon: 'code', title: t('Python майданчик'), desc: t('Інтерактивний редактор з Pyodide, turtle, tkinter'), path: '/python' },
    { icon: 'school', title: t('Курс Python'), desc: t('54 уроки від print() до класів'), path: '/course' },
    { icon: 'assignment', title: t('Задачі'), desc: t('42 задачі з автоперевіркою'), path: '/tasks' },
    { icon: 'calendar_today', title: t('Щодня'), desc: t('Єжеденні виклики та рейтинги'), path: '/daily' },
    { icon: 'storefront', title: t('Магазинчик модулів'), desc: t('33+ PyPI пакети + Pyodide'), path: '/modules' },
    { icon: 'sports_esports', title: t('12 ігор'), desc: t('Змійка, 2048, Сапер, Пам\'ять...'), path: '/games' },
  ];

  const recentActivity = isLoggedIn ? [
    { label: t('Останній урок'), value: 'Функції', time: '2 год назад' },
    { label: t('Остання задача'), value: 'Фібоначчі', time: '5 год назад' },
    { label: t('Остання гра'), value: '2048: 4096', time: 'вчора' },
  ] : [];

  return (
    <div class="home-page">
      <header class="hero">
        <div class="hero-content">
          <h1 class="hero-title">python-copier</h1>
          <p class="hero-subtitle">{t('Вчись, грай, кодуй — усе в браузері')}</p>
          <div class="hero-actions">
            <a href="/python" class="btn btn-primary btn-lg">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="/icons.svg#play_arrow" /></svg>
              {t('Спробувати Python')}
            </a>
            <a href="/course" class="btn btn-secondary btn-lg">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="/icons.svg#school" /></svg>
              {t('Почати курс')}
            </a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="code-preview">
            <div class="code-header">
              <span class="code-filename">hello.py</span>
              <span class="code-language">Python</span>
            </div>
            <pre><code>{`def greet(name: str) -> str:
    return f"Привіт, {name}! 🐍"

print(greet("Світ"))`}</code></pre>
          </div>
        </div>
      </header>

      <section class="features-section">
        <h2 class="section-title">{t('Можливості')}</h2>
        <div class="features-grid">
          {features.map((feature) => (
            <a href={feature.path} class="feature-card" key={feature.title}>
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                  <use href={`/icons.svg#${feature.icon}`} />
                </svg>
              </div>
              <h3 class="feature-title">{feature.title}</h3>
              <p class="feature-desc">{feature.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {isLoggedIn && recentActivity.length > 0 && (
        <section class="activity-section">
          <div class="section-header">
            <h2 class="section-title">{t('Остання активність')}</h2>
            <a href="/profile" class="btn btn-ghost btn-sm">{t('Усе')}</a>
          </div>
          <div class="activity-list">
            {recentActivity.map((activity) => (
              <div class="activity-item" key={activity.label}>
                <div class="activity-info">
                  <span class="activity-label">{activity.label}</span>
                  <span class="activity-value">{activity.value}</span>
                </div>
                <time class="activity-time">{activity.time}</time>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer class="page-footer">
        <p>{t('python-copier v2.0.0-dev — MIT License')}</p>
        <p>
          <a href="https://github.com/nothing12-glitch/python-copier" target="_blank" rel="noopener">
            GitHub
          </a>
          {' | '}
          <a href="/help">{t('Допомога')}</a>
          {' | '}
          <a href="/feedback">{t('Відгуки')}</a>
        </p>
      </footer>

      <style jsx>{`
        .home-page {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-8);
          align-items: center;
          padding: var(--space-12) var(--space-6);
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }
        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 var(--space-4);
          line-height: 1.1;
        }
        .hero-subtitle {
          font-size: var(--font-size-xl);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-8);
          max-width: 500px;
        }
        .hero-actions {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
        }
        .code-preview {
          background: var(--color-bg-tertiary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .code-header {
          display: flex;
          justify-content: space-between;
          padding: var(--space-2) var(--space-4);
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border);
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }
        .code-preview pre {
          margin: 0;
          padding: var(--space-4);
          overflow: auto;
        }
        .code-preview code {
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
        }
        .features-section,
        .activity-section {
          padding: var(--space-8) var(--space-6);
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }
        .section-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin: 0 0 var(--space-6);
        }
        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-4);
        }
        .feature-card {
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
        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-primary);
        }
        .feature-icon {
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
        .feature-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-2);
        }
        .feature-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin: 0;
          line-height: var(--line-height-relaxed);
        }
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .activity-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
        }
        .activity-info {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }
        .activity-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }
        .activity-value {
          font-size: var(--font-size-base);
          font-weight: 500;
          color: var(--color-text-primary);
        }
        .activity-time {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          white-space: nowrap;
        }
        .page-footer {
          margin-top: auto;
          padding: var(--space-8) var(--space-6);
          text-align: center;
          color: var(--color-text-tertiary);
          font-size: var(--font-size-sm);
          border-top: 1px solid var(--color-border);
        }
        .page-footer a {
          color: var(--color-text-secondary);
        }
        .page-footer a:hover {
          color: var(--color-primary);
        }

        @media (max-width: 768px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-subtitle {
            max-width: none;
          }
          .hero-actions {
            justify-content: center;
          }
          .hero-visual {
            order: -1;
            max-width: 400px;
            margin: 0 auto;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;
/** Profile page - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n, rootStore } from '@python-copier/core';

export function Profile() {
  const { t } = useI18n();
  const user = rootStore.auth.value.user;
  const isLoggedIn = rootStore.auth.value.isLoggedIn;

  if (!isLoggedIn) {
    return (
      <div class="profile-page">
        <div class="auth-prompt">
          <svg viewBox="0 0 24 24" width="64" height="64" aria-hidden="true" style={{ opacity: 0.5 }}>
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor" />
          </svg>
          <h2>{t('Увійдіть, щоб переглядати профіль')}</h2>
          <p>{t('Синхронізуйте прогрес між пристроями')}</p>
          <button class="btn btn-primary btn-lg" onClick={() => rootStore.auth.value.loginWithGitHub('/profile')}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="/icons.svg#login" /></svg>
            {t('Увійти через GitHub')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div class="profile-page">
      <header class="page-header">
        <h1 class="page-title">{t('Профіль')}</h1>
      </header>

      <div class="profile-grid">
        <div class="profile-main">
          <div class="profile-header-card">
            <div class="profile-avatar-section">
              <img src={user?.avatar || '/default-avatar.svg'} alt="" class="profile-avatar" />
              <div class="profile-info">
                <h2 class="profile-name">{user?.displayName}</h2>
                <p class="profile-handle">@{user?.handle}</p>
                <div class="profile-badges">
                  <span class="badge badge-primary">{user?.isCloud ? t('Хмарний') : t('Локальний')}</span>
                  <span class="badge badge-neutral">{t('Рівень')} {rootStore.season.value.league + 1}</span>
                </div>
              </div>
            </div>
            <div class="profile-stats">
              <div class="stat">
                <span class="stat-value">{rootStore.season.value.xp}</span>
                <span class="stat-label">{t('XP')}</span>
              </div>
              <div class="stat">
                <span class="stat-value">{rootStore.season.value.daysWithBonus}</span>
                <span class="stat-label">{t('Дні бонусу')}</span>
              </div>
              <div class="stat">
                <span class="stat-value">{rootStore.course.value.completedLessons.size}</span>
                <span class="stat-label">{t('Уроків')}</span>
              </div>
              <div class="stat">
                <span class="stat-value">{rootStore.tasks.value.completedTasks.size}</span>
                <span class="stat-label">{t('Задач')}</span>
              </div>
            </div>
          </div>

          <div class="profile-section">
            <h3>{t('Досягнення')}</h3>
            <div class="achievements-grid">
              {[...rootStore.profile.value.achievements].slice(0, 6).map((ach) => (
                <div class="achievement-item" key={ach}>
                  <span class="achievement-icon">🏆</span>
                  <span>{ach}</span>
                </div>
              ))}
              {rootStore.profile.value.achievements.size === 0 && (
                <p class="empty-hint">{t('Ще немає досягнень')}</p>
              )}
            </div>
          </div>
        </div>

        <div class="profile-sidebar">
          <div class="profile-card">
            <h3>{t('Рекорди уграх')}</h3>
            <ul class="records-list">
              {Array.from(rootStore.games.value.scores.entries()).slice(0, 5).map((entry) => {
                const [game, score] = entry;
                return (
                  <li key={game}>
                    <span>{game}</span>
                    <span>{score.value}</span>
                  </li>
                );
              })}
              {rootStore.games.value.scores.size === 0 && (
                <li class="empty-hint">{t('Ще немає рекордів')}</li>
              )}
            </ul>
          </div>

          <div class="profile-card">
            <h3>{t('Власні програми')}</h3>
            <p class="own-programs-count">
              {rootStore.profile.value.stats.own_programs || 0} {t('програм')}
            </p>
            <a href="/python" class="btn btn-primary btn-block btn-sm">
              {t('Написати нову')}
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .auth-prompt {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: var(--space-4);
          padding: var(--space-8);
        }
        .auth-prompt h2 {
          margin: 0;
          font-size: var(--font-size-xl);
        }
        .auth-prompt p {
          margin: 0;
          color: var(--color-text-secondary);
        }
        .profile-grid {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: var(--space-4);
          flex: 1;
        }
        .profile-header-card {
          margin-bottom: var(--space-4);
        }
        .profile-avatar-section {
          display: flex;
          gap: var(--space-4);
          margin-bottom: var(--space-4);
        }
        .profile-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
        }
        .profile-name {
          margin: 0 0 var(--space-1);
          font-size: var(--font-size-xl);
        }
        .profile-handle {
          margin: 0 0 var(--space-2);
          color: var(--color-text-secondary);
        }
        .profile-badges {
          display: flex;
          gap: var(--space-2);
        }
        .profile-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-4);
        }
        .stat {
          text-align: center;
          padding: var(--space-4);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-lg);
        }
        .stat-value {
          display: block;
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--color-primary);
        }
        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }
        .profile-section h3 {
          font-size: var(--font-size-lg);
          margin: 0 0 var(--space-3);
        }
        .achievements-grid {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }
        .achievement-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
        }
        .empty-hint {
          color: var(--color-text-tertiary);
          font-size: var(--font-size-sm);
        }
        .profile-card {
          margin-bottom: var(--space-4);
        }
        .profile-card h3 {
          font-size: var(--font-size-base);
          margin: 0 0 var(--space-3);
        }
        .records-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .records-list li {
          display: flex;
          justify-content: space-between;
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
        }
        .own-programs-count {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--color-primary);
          text-align: center;
          margin: var(--space-4) 0;
        }

        @media (max-width: 768px) {
          .profile-grid {
            grid-template-columns: 1fr;
          }
          .profile-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}

export default Profile;
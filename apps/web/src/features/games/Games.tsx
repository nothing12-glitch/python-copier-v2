/** Games hub - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n } from '@python-copier/core';
import { rootStore } from '@python-copier/core';

export function Games() {
  const { t } = useI18n();

  const gamesList = [
    { id: 'tictactoe', title: t('Хрестики-нулики'), icon: 'grid_on', desc: t('Класична гра проти комп\'ютера або друга') },
    { id: 'snake', title: t('Змійка'), icon: 'search', desc: t('Збирай яблука, не натрапи на себе') },
    { id: 'memory', title: t('Пам\'ять'), icon: 'style', desc: t('Знаходь пари однакових карток') },
    { id: '2048', title: '2048', icon: 'confirmation_number', desc: t('З\'єднуй плитки, досягай 2048') },
    { id: 'rps', title: t('Камінь/Ножиці/Папір'), icon: 'gesture', desc: t('Перемагай комп\'ютер у матчі') },
    { id: 'reaction', title: t('Реакція'), icon: 'timer', desc: t('Перевір свою швидкість реакції') },
    { id: 'simon', title: t('Саймон'), icon: 'music_note', desc: t('Запам\'ятай та повторіть послідовність') },
    { id: 'minesweeper', title: t('Сапер'), icon: 'warning', desc: t('Знайди всіomini без вибуху') },
    { id: 'guess', title: t('Вгадай число'), icon: 'help', desc: t('Вгадай число від 1 до 100') },
    { id: 'hanoi', title: t('Ханойська вежа'), icon: 'account_tree', desc: t('Перенеси диски на інший стрижень') },
    { id: '15puzzle', title: t('П\'ятнашки'), icon: 'grid_3x3', desc: t('Збери картинку, сунувши плитки') },
    { id: 'maze', title: t('Лабіринт'), icon: 'map', desc: t('Знайди вихід з лабіринту') },
  ];

  return (
    <div class="games-page">
      <header class="page-header">
        <div>
          <h1 class="page-title">{t('Ігровий хаб')}</h1>
          <p class="page-subtitle">{t('12 ігор з рекордами та досягненнями')}</p>
        </div>
      </header>

      <div class="games-grid">
        {gamesList.map((game) => (
          <a href={`/games/${game.id}`} class="game-card" key={game.id}>
            <div class="game-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <use href={`/icons.svg#${game.icon}`} />
              </svg>
            </div>
            <h3 class="game-title">{game.title}</h3>
            <p class="game-desc">{game.desc}</p>
            <div class="game-meta">
              <span class="badge badge-primary">{t('Грати')}</span>
            </div>
          </a>
        ))}
      </div>

      <style jsx>{`
        .games-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .games-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: var(--space-4);
          flex: 1;
        }
        .game-card {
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
        .game-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-primary);
        }
        .game-icon {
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
        .game-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-2);
        }
        .game-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin: 0 0 var(--space-4);
          flex: 1;
        }
        .game-meta {
          display: flex;
          justify-content: flex-end;
        }
      `}</style>
    </div>
  );
}

export default Games;
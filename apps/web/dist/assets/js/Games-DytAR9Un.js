import{u as t,d as i}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function o(){const{t:e}=t(),a=[{id:"tictactoe",title:e("Хрестики-нулики"),icon:"grid_on",desc:e("Класична гра проти комп'ютера або друга")},{id:"snake",title:e("Змійка"),icon:"search",desc:e("Збирай яблука, не натрапи на себе")},{id:"memory",title:e("Пам'ять"),icon:"style",desc:e("Знаходь пари однакових карток")},{id:"2048",title:"2048",icon:"confirmation_number",desc:e("З'єднуй плитки, досягай 2048")},{id:"rps",title:e("Камінь/Ножиці/Папір"),icon:"gesture",desc:e("Перемагай комп'ютер у матчі")},{id:"reaction",title:e("Реакція"),icon:"timer",desc:e("Перевір свою швидкість реакції")},{id:"simon",title:e("Саймон"),icon:"music_note",desc:e("Запам'ятай та повторіть послідовність")},{id:"minesweeper",title:e("Сапер"),icon:"warning",desc:e("Знайди всіomini без вибуху")},{id:"guess",title:e("Вгадай число"),icon:"help",desc:e("Вгадай число від 1 до 100")},{id:"hanoi",title:e("Ханойська вежа"),icon:"account_tree",desc:e("Перенеси диски на інший стрижень")},{id:"15puzzle",title:e("П'ятнашки"),icon:"grid_3x3",desc:e("Збери картинку, сунувши плитки")},{id:"maze",title:e("Лабіринт"),icon:"map",desc:e("Знайди вихід з лабіринту")}];return i("div",{class:"games-page",children:[i("header",{class:"page-header",children:i("div",{children:[i("h1",{class:"page-title",children:e("Ігровий хаб")}),i("p",{class:"page-subtitle",children:e("12 ігор з рекордами та досягненнями")})]})}),i("div",{class:"games-grid",children:a.map(r=>i("a",{href:`/games/${r.id}`,class:"game-card",children:[i("div",{class:"game-icon",children:i("svg",{viewBox:"0 0 24 24",width:"28",height:"28","aria-hidden":"true",children:i("use",{href:`/icons.svg#${r.icon}`})})}),i("h3",{class:"game-title",children:r.title}),i("p",{class:"game-desc",children:r.desc}),i("div",{class:"game-meta",children:i("span",{class:"badge badge-primary",children:e("Грати")})})]},r.id))}),i("style",{jsx:!0,children:`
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
      `})]})}export{o as Games,o as default};

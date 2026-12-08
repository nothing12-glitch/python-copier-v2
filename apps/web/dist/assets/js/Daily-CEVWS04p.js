import{u as i,d as a}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function d(){const{t:e}=i();return a("div",{class:"daily-page",children:[a("header",{class:"page-header",children:a("div",{children:[a("h1",{class:"page-title",children:e("Щоденний виклик")}),a("p",{class:"page-subtitle",children:e("Нове завдання кожного дня")})]})}),a("div",{class:"daily-card",children:[a("div",{class:"daily-header",children:[a("div",{class:"daily-date",children:[a("span",{class:"day-number",children:"15"}),a("span",{class:"day-name",children:e("Грудня")})]}),a("div",{class:"daily-streak",children:[a("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:a("use",{href:"/icons.svg#local_fire_department"})}),a("span",{children:["7 ",e("днів поспіль")]})]})]}),a("h2",{class:"daily-title",children:e("Завдання: Фібоначчі")}),a("p",{class:"daily-desc",children:e("Напишіть функцію, що повертає n-те число Фібоначчі")}),a("div",{class:"daily-actions",children:a("a",{href:"/tasks/daily/fibonacci",class:"btn btn-primary btn-lg",children:[a("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:a("use",{href:"/icons.svg#play_arrow"})}),e("Розв'язати")]})}),a("div",{class:"daily-leaderboard",children:[a("h3",{children:e("Лідери сьогодні")}),a("ol",{class:"leaderboard-list",children:[a("li",{children:[a("span",{children:"1."})," ",a("span",{children:"@python_master"})," ",a("span",{children:"45 XP"})]}),a("li",{children:[a("span",{children:"2."})," ",a("span",{children:"@code_ninja"})," ",a("span",{children:"42 XP"})]}),a("li",{children:[a("span",{children:"3."})," ",a("span",{children:"@learner_ua"})," ",a("span",{children:"38 XP"})]})]})]})]}),a("style",{jsx:!0,children:`
        .daily-page {
          display: flex;
          flex-direction: column;
          height: 100%;
          max-width: 600px;
          margin: 0 auto;
          width: 100%;
        }
        .daily-card {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .daily-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-6);
        }
        .daily-date {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .day-number {
          font-size: 4rem;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1;
        }
        .day-name {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
        }
        .daily-streak {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--color-warning-light, #fef3c7);
          color: var(--color-warning);
          border-radius: var(--radius-full);
          font-weight: 500;
        }
        .daily-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin: 0 0 var(--space-2);
        }
        .daily-desc {
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-6);
          line-height: var(--line-height-relaxed);
        }
        .daily-actions {
          margin-bottom: var(--space-8);
        }
        .daily-leaderboard h3 {
          font-size: var(--font-size-lg);
          margin: 0 0 var(--space-4);
        }
        .leaderboard-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .leaderboard-list li {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-md);
        }
        .leaderboard-list li span:first-child {
          font-weight: 600;
          color: var(--color-primary);
          min-width: 32px;
        }
        .leaderboard-list li span:nth-child(2) {
          flex: 1;
        }
        .leaderboard-list li span:last-child {
          font-weight: 500;
          color: var(--color-text-secondary);
        }
      `})]})}export{d as Daily,d as default};

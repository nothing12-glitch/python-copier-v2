import{u as c,r,d as e}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function p(){const{t:a}=c(),s=r.auth.value.user;return r.auth.value.isLoggedIn?e("div",{class:"profile-page",children:[e("header",{class:"page-header",children:e("h1",{class:"page-title",children:a("Профіль")})}),e("div",{class:"profile-grid",children:[e("div",{class:"profile-main",children:[e("div",{class:"profile-header-card",children:[e("div",{class:"profile-avatar-section",children:[e("img",{src:s?.avatar||"/default-avatar.svg",alt:"",class:"profile-avatar"}),e("div",{class:"profile-info",children:[e("h2",{class:"profile-name",children:s?.displayName}),e("p",{class:"profile-handle",children:["@",s?.handle]}),e("div",{class:"profile-badges",children:[e("span",{class:"badge badge-primary",children:s?.isCloud?a("Хмарний"):a("Локальний")}),e("span",{class:"badge badge-neutral",children:[a("Рівень")," ",r.season.value.league+1]})]})]})]}),e("div",{class:"profile-stats",children:[e("div",{class:"stat",children:[e("span",{class:"stat-value",children:r.season.value.xp}),e("span",{class:"stat-label",children:a("XP")})]}),e("div",{class:"stat",children:[e("span",{class:"stat-value",children:r.season.value.daysWithBonus}),e("span",{class:"stat-label",children:a("Дні бонусу")})]}),e("div",{class:"stat",children:[e("span",{class:"stat-value",children:r.course.value.completedLessons.size}),e("span",{class:"stat-label",children:a("Уроків")})]}),e("div",{class:"stat",children:[e("span",{class:"stat-value",children:r.tasks.value.completedTasks.size}),e("span",{class:"stat-label",children:a("Задач")})]})]})]}),e("div",{class:"profile-section",children:[e("h3",{children:a("Досягнення")}),e("div",{class:"achievements-grid",children:[[...r.profile.value.achievements].slice(0,6).map(i=>e("div",{class:"achievement-item",children:[e("span",{class:"achievement-icon",children:"🏆"}),e("span",{children:i})]},i)),r.profile.value.achievements.size===0&&e("p",{class:"empty-hint",children:a("Ще немає досягнень")})]})]})]}),e("div",{class:"profile-sidebar",children:[e("div",{class:"profile-card",children:[e("h3",{children:a("Рекорди уграх")}),e("ul",{class:"records-list",children:[Array.from(r.games.value.scores.entries()).slice(0,5).map(i=>{const[l,t]=i;return e("li",{children:[e("span",{children:l}),e("span",{children:t.value})]},l)}),r.games.value.scores.size===0&&e("li",{class:"empty-hint",children:a("Ще немає рекордів")})]})]}),e("div",{class:"profile-card",children:[e("h3",{children:a("Власні програми")}),e("p",{class:"own-programs-count",children:[r.profile.value.stats.own_programs||0," ",a("програм")]}),e("a",{href:"/python",class:"btn btn-primary btn-block btn-sm",children:a("Написати нову")})]})]})]}),e("style",{jsx:!0,children:`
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
      `})]}):e("div",{class:"profile-page",children:e("div",{class:"auth-prompt",children:[e("svg",{viewBox:"0 0 24 24",width:"64",height:"64","aria-hidden":"true",style:{opacity:.5},children:e("path",{d:"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",fill:"currentColor"})}),e("h2",{children:a("Увійдіть, щоб переглядати профіль")}),e("p",{children:a("Синхронізуйте прогрес між пристроями")}),e("button",{class:"btn btn-primary btn-lg",onClick:()=>r.auth.value.loginWithGitHub("/profile"),children:[e("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:e("use",{href:"/icons.svg#login"})}),a("Увійти через GitHub")]})]})})}export{p as Profile,p as default};

import{u as c,d as e,c as n,r as a}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function p(){const{t:i,locale:s,setLocale:l}=c(),o=[{id:"general",title:i("Загальні"),icon:"settings"},{id:"appearance",title:i("Вигляд"),icon:"palette"},{id:"editor",title:i("Редактор"),icon:"code"},{id:"python",title:i("Python"),icon:"terminal"},{id:"games",title:i("Ігри"),icon:"sports_esports"},{id:"account",title:i("Акаунт"),icon:"person"},{id:"data",title:i("Дані"),icon:"storage"},{id:"about",title:i("Про додаток"),icon:"info"}];return e("div",{class:"settings-page",children:[e("header",{class:"page-header",children:e("h1",{class:"page-title",children:i("Налаштування")})}),e("div",{class:"settings-layout",children:[e("nav",{class:"settings-nav","aria-label":i("Розділи налаштувань"),children:e("ul",{children:o.map(t=>e("li",{children:e("a",{href:`#${t.id}`,class:"settings-nav-link",children:[e("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:e("use",{href:`/icons.svg#${t.icon}`})}),t.title]})},t.id))})}),e("div",{class:"settings-content",children:[e("section",{id:"general",class:"settings-section",children:[e("h2",{children:i("Загальні")}),e("div",{class:"setting-group",children:[e("label",{class:"setting-item",children:[e("div",{class:"setting-info",children:[e("span",{class:"setting-label",children:i("Мова")}),e("span",{class:"setting-desc",children:i("Мова інтерфейсу")})]}),e("select",{class:"form-select",value:s,onChange:t=>{const r=t.target;l(r.value)},children:[e("option",{value:"uk",children:"Українська"}),e("option",{value:"en",children:"English"}),e("option",{value:"tr",children:"Türkçe"}),e("option",{value:"de",children:"Deutsch"}),e("option",{value:"pl",children:"Polski"}),e("option",{value:"es",children:"Español"}),e("option",{value:"fr",children:"Français"}),e("option",{value:"it",children:"Italiano"}),e("option",{value:"pt",children:"Português"}),e("option",{value:"nl",children:"Nederlands"}),e("option",{value:"sv",children:"Svenska"}),e("option",{value:"cs",children:"Čeština"}),e("option",{value:"hu",children:"Magyar"}),e("option",{value:"ro",children:"Română"}),e("option",{value:"el",children:"Ελληνικά"}),e("option",{value:"id",children:"Bahasa Indonesia"}),e("option",{value:"hi",children:"हिन्दी"}),e("option",{value:"zh",children:"中文"}),e("option",{value:"ja",children:"日本語"}),e("option",{value:"ko",children:"한국어"})]})]}),e("label",{class:"setting-item",children:[e("div",{class:"setting-info",children:[e("span",{class:"setting-label",children:i("Тема")}),e("span",{class:"setting-desc",children:i("Кользова схема інтерфейсу")})]}),e("div",{class:"theme-options",children:["auto","light","dark"].map(t=>e("label",{class:`theme-option ${n.value.theme===t?"active":""}`,children:[e("input",{type:"radio",name:"theme",value:t,checked:n.value.theme===t,onChange:()=>n.value.setTheme(t)}),e("span",{class:"theme-option-content",children:[e("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:e("use",{href:"/icons.svg#{theme === 'auto' ? 'brightness_auto' : theme === 'light' ? 'light_mode' : 'dark_mode'}"})}),e("span",{children:i(t==="auto"?"Авто":t==="light"?"Світла":"Темна")})]})]},t))})]}),e("label",{class:"setting-item",children:[e("div",{class:"setting-info",children:[e("span",{class:"setting-label",children:i("Режим фокусу")}),e("span",{class:"setting-desc",children:i("Приховує бокове меню та верхню панель (Ctrl+Shift+F)")})]}),e("button",{class:"btn btn-secondary",onClick:()=>n.value.toggleFocusMode(),children:n.value.focusMode?i("Увімкнено"):i("Увімкнути")})]})]})]}),e("section",{id:"appearance",class:"settings-section",children:[e("h2",{children:i("Вигляд")}),e("div",{class:"setting-group",children:e("p",{class:"setting-placeholder",children:i("Налаштування вигляду (акценти, анімації, скляний ефект) будуть додані пізніше")})})]}),e("section",{id:"editor",class:"settings-section",children:[e("h2",{children:i("Редактор")}),e("div",{class:"setting-group",children:e("p",{class:"setting-placeholder",children:i("Налаштування редактора (табуляція, автодоповнення, лінії) будуть додані пізніше")})})]}),e("section",{id:"python",class:"settings-section",children:[e("h2",{children:i("Python")}),e("div",{class:"setting-group",children:e("p",{class:"setting-placeholder",children:i("Налаштування Pyodide (автозавантаження пакетів, ліміти) будуть додані пізніше")})})]}),e("section",{id:"games",class:"settings-section",children:[e("h2",{children:i("Ігри")}),e("div",{class:"setting-group",children:e("p",{class:"setting-placeholder",children:i("Налаштування ігор (швидкість, складність, розміри) будуть додані пізніше")})})]}),e("section",{id:"account",class:"settings-section",children:[e("h2",{children:i("Акаунт")}),e("div",{class:"setting-group",children:a.auth.value.isLoggedIn?e("div",{class:"account-info",children:[e("p",{children:[i("Ви увійшли як")," ",e("strong",{children:a.auth.value.user?.displayName})," (@",a.auth.value.user?.handle,")"]}),e("p",{children:a.auth.value.user?.isCloud?i("Хмарний акаунт"):i("Локальний акаунт")}),e("button",{class:"btn btn-danger",onClick:()=>a.auth.value.logout(),children:i("Вийти")})]}):e("p",{children:i("Ви не увійшли")})})]}),e("section",{id:"data",class:"settings-section",children:[e("h2",{children:i("Дані")}),e("div",{class:"setting-group",children:[e("button",{class:"btn btn-secondary",onClick:()=>{},children:i("Експорт даних")}),e("button",{class:"btn btn-secondary",onClick:()=>{},children:i("Імпорт даних")}),e("button",{class:"btn btn-danger",onClick:()=>{},children:i("Очистити всі дані")})]})]}),e("section",{id:"about",class:"settings-section",children:[e("h2",{children:i("Про додаток")}),e("div",{class:"about-info",children:[e("p",{children:e("strong",{children:"python-copier v2.0.0-dev"})}),e("p",{children:i("Навчальний майданчик: Python, ігри, інструменти")}),e("p",{children:i("Ліцензія: MIT")}),e("p",{children:e("a",{href:"https://github.com/nothing12-glitch/python-copier",target:"_blank",rel:"noopener",children:"GitHub"})})]})]})]})]}),e("style",{jsx:!0,children:`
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
      `})]})}export{p as Settings,p as default};

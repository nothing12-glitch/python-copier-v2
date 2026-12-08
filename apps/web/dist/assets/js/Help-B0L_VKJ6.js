import{u as l,d as r}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function d(){const{t:e}=l(),o=[{q:e("Чому перший запуск Python триває довго?"),a:e("При першому запуску завантажується Pyodide (CPython у WebAssembly) — це ~6-10 МБ. Після завантаження він кешується, і наступні запуски миттєві.")},{q:e("Де знайти модулі для Python?"),a:e("Розділ «Магазинчик модулів» — там усі Pyodide-пакети та 33+ перевірені PyPI-розширення. Можна встановити в один клік.")},{q:e("Як змінити мову інтерфейсу?"),a:e("Налаштування → Загальні → Мова. Або використовуйте глобальний пошук (/) і введіть назву мови.")},{q:e("Як почати навчання заново?"),a:e("Налаштування → Дані → Очистити всі дані (але це видалить і прогрес уграх). Або створіть новий профіль.")}],s=[{keys:["Ctrl","Enter"],action:e("Запустити код")},{keys:["Ctrl","S"],action:e("Зберегти програму")},{keys:["Ctrl","/"],action:e("Коментувати/розкоментувати рядок")},{keys:["Ctrl","Shift","F"],action:e("Режим фокусу")},{keys:["/"],action:e("Глобальний пошук")},{keys:["Esc"],action:e("Закрити модалки / вихід з фокусу")}];return r("div",{class:"help-page",children:[r("header",{class:"page-header",children:[r("h1",{class:"page-title",children:e("Допомога")}),r("p",{class:"page-subtitle",children:e("Відповіді на популярні запитання")})]}),r("section",{class:"help-section",children:[r("h2",{children:e("Поширені запитання")}),r("div",{class:"faq-list",children:o.map((a,i)=>r("details",{class:"faq-item",children:[r("summary",{children:a.q}),r("p",{children:a.a})]},i))})]}),r("section",{class:"help-section",children:[r("h2",{children:e("Клавіатурні скорочення")}),r("div",{class:"shortcuts-grid",children:s.map(a=>r("div",{class:"shortcut-item",children:[r("kbd",{class:"shortcut-keys",children:a.keys.map((i,t)=>r("span",{children:[i,t<a.keys.length-1&&r("span",{class:"kbd-sep",children:"+"})]},t))}),r("span",{children:a.action})]},a.action))})]}),r("section",{class:"help-section",children:[r("h2",{children:e("Корисні посилання")}),r("ul",{class:"links-list",children:[r("li",{children:r("a",{href:"https://github.com/nothing12-glitch/python-copier",target:"_blank",rel:"noopener",children:"GitHub репозиторій"})}),r("li",{children:r("a",{href:"https://pyodide.org/",target:"_blank",rel:"noopener",children:"Pyodide документація"})}),r("li",{children:r("a",{href:"https://github.com/nothing12-glitch/python-copier/issues",target:"_blank",rel:"noopener",children:"Повідомити про помилку"})}),r("li",{children:r("a",{href:"/feedback",children:"Відгуки та пропозиції"})})]})]}),r("style",{jsx:!0,children:`
        .help-page {
          display: flex;
          flex-direction: column;
          height: 100%;
          max-width: 800px;
          margin: 0 auto;
          width: 100%;
        }
        .help-section {
          margin-bottom: var(--space-8);
        }
        .help-section h2 {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-4);
          padding-bottom: var(--space-2);
          border-bottom: 1px solid var(--color-border);
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .faq-item {
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        .faq-item summary {
          padding: var(--space-4);
          font-weight: 500;
          cursor: pointer;
          list-style: none;
        }
        .faq-item summary::-webkit-details-marker {
          display: none;
        }
        .faq-item summary::after {
          content: '';
          display: inline-block;
          width: 0;
          height: 0;
          margin-left: var(--space-2);
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 6px solid var(--color-text-tertiary);
          transition: transform var(--transition-fast);
        }
        .faq-item[open] summary::after {
          transform: rotate(180deg);
        }
        .faq-item p {
          padding: 0 var(--space-4) var(--space-4);
          margin: 0;
          color: var(--color-text-secondary);
          line-height: var(--line-height-relaxed);
        }
        .shortcuts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-3);
        }
        .shortcut-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
        }
        .shortcut-keys {
          display: inline-flex;
          align-items: center;
          gap: var(--space-1);
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
        }
        .shortcut-keys kbd {
          background: var(--color-bg-tertiary);
          padding: var(--space-1) var(--space-2);
          border-radius: var(--radius-sm);
          border: 1px solid var(--color-border);
        }
        .kbd-sep {
          color: var(--color-text-tertiary);
        }
        .links-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .links-list a {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          text-decoration: none;
          transition: all var(--transition-fast);
        }
        .links-list a:hover {
          border-color: var(--color-primary);
          background: var(--color-primary-light);
        }
      `})]})}export{d as Help,d as default};

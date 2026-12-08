import{u as l,d as e}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function t(){const{t:a}=l(),r=[{id:"popular",title:a("Популярні"),icon:"trending_up"},{id:"data",title:a("Аналітика даних"),icon:"analytics"},{id:"science",title:a("Наука"),icon:"science"},{id:"web",title:a("Веб"),icon:"web"},{id:"text",title:a("Текст"),icon:"text_fields"},{id:"pypi",title:a("PyPI розширення"),icon:"extension"}],s=[{name:"numpy",version:"1.26.0",desc:a("Математика та масиви"),installed:!0},{name:"pandas",version:"2.1.0",desc:a("Аналіз даних"),installed:!0},{name:"matplotlib",version:"3.8.0",desc:a("Графіки"),installed:!0},{name:"requests",version:"2.31.0",desc:a("HTTP клієнт"),installed:!1},{name:"pillow",version:"10.0.0",desc:a("Зображення"),installed:!1},{name:"sympy",version:"1.12",desc:a("Символьна математика"),installed:!1}];return e("div",{class:"modules-page",children:[e("header",{class:"page-header",children:[e("div",{children:[e("h1",{class:"page-title",children:a("Магазинчик модулів")}),e("p",{class:"page-subtitle",children:a("Pyodide пакети + PyPI розширення")})]}),e("div",{class:"page-actions",children:e("input",{type:"search",class:"form-input",placeholder:a("Пошук модулів..."),style:{maxWidth:"300px"}})})]}),e("div",{class:"modules-tabs",children:r.map(i=>e("button",{class:"tab",children:[e("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:e("use",{href:`/icons.svg#${i.icon}`})}),i.title]},i.id))}),e("div",{class:"modules-grid",children:s.map(i=>e("div",{class:"module-card",children:[e("div",{class:"module-header",children:[e("h3",{class:"module-name",children:i.name}),e("span",{class:"module-version",children:i.version})]}),e("p",{class:"module-desc",children:i.desc}),e("div",{class:"module-actions",children:[i.installed?e("span",{class:"badge badge-success",children:a("Встановлено")}):e("button",{class:"btn btn-primary btn-sm",children:[e("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",children:e("use",{href:"/icons.svg#download"})}),a("Встановити")]}),e("button",{class:"btn btn-ghost btn-sm",children:[e("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",children:e("use",{href:"/icons.svg#info"})}),a("Деталі")]})]})]},i.name))}),e("style",{jsx:!0,children:`
        .modules-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .modules-tabs {
          display: flex;
          gap: var(--space-1);
          overflow-x: auto;
          padding-bottom: var(--space-2);
          margin-bottom: var(--space-4);
        }
        .tab {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--color-text-secondary);
          background: var(--color-bg-tertiary);
          border: none;
          border-radius: var(--radius-full);
          cursor: pointer;
          white-space: nowrap;
          transition: all var(--transition-fast);
        }
        .tab:hover {
          background: var(--color-border);
          color: var(--color-text-primary);
        }
        .tab.active {
          background: var(--color-primary);
          color: white;
        }
        .modules-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-4);
          flex: 1;
        }
        .module-card {
          display: flex;
          flex-direction: column;
          padding: var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
        }
        .module-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: var(--space-2);
        }
        .module-name {
          font-size: var(--font-size-lg);
          font-weight: 600;
          font-family: var(--font-family-mono);
          margin: 0;
        }
        .module-version {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
          background: var(--color-bg-tertiary);
          padding: var(--space-1) var(--space-2);
          border-radius: var(--radius-full);
        }
        .module-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-4);
          flex: 1;
        }
        .module-actions {
          display: flex;
          gap: var(--space-2);
        }
      `})]})}export{t as Modules,t as default};

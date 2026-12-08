import{u as l,d as r}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function t(){const{t:e}=l(),i=[{id:"basic",title:e("Основи"),count:14,icon:"looks_one",color:"#10b981"},{id:"conditions",title:e("Умови та цикли"),count:14,icon:"looks_two",color:"#3b82f6"},{id:"strings",title:e("Рядки та послідовності"),count:14,icon:"looks_3",color:"#8b5cf6"}];return r("div",{class:"tasks-page",children:[r("header",{class:"page-header",children:r("div",{children:[r("h1",{class:"page-title",children:e("Задачі з автоперевіркою")}),r("p",{class:"page-subtitle",children:e("42 задачі трьох рівнів складності")})]})}),r("div",{class:"levels-grid",children:i.map(o=>r("a",{href:`/tasks/${o.id}`,class:"level-card",style:{"--level-color":o.color},children:[r("div",{class:"level-icon",children:r("svg",{viewBox:"0 0 24 24",width:"28",height:"28","aria-hidden":"true",children:r("use",{href:`/icons.svg#${o.icon}`})})}),r("h3",{class:"level-title",children:o.title}),r("p",{class:"level-count",children:[o.count," ",e("задач")]}),r("div",{class:"level-progress",children:[r("div",{class:"progress-bar",children:r("div",{class:"progress-fill",style:{width:"0%"}})}),r("span",{children:e("Прогрес: 0%")})]})]},o.id))}),r("style",{jsx:!0,children:`
        .tasks-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .levels-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-4);
          flex: 1;
        }
        .level-card {
          display: flex;
          flex-direction: column;
          padding: var(--space-6);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          text-decoration: none;
          color: inherit;
          transition: transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
          position: relative;
          overflow: hidden;
        }
        .level-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--level-color);
        }
        .level-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--level-color);
        }
        .level-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          background: var(--color-bg-tertiary);
          color: var(--level-color);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-4);
        }
        .level-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-1);
        }
        .level-count {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin: 0 0 var(--space-4);
        }
        .level-progress {
          margin-top: auto;
        }
        .progress-bar {
          height: 6px;
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: var(--space-2);
        }
        .progress-fill {
          height: 100%;
          background: var(--level-color);
          border-radius: var(--radius-full);
          transition: width 0.3s ease;
        }
        .level-progress > span {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
      `})]})}export{t as Tasks,t as default};

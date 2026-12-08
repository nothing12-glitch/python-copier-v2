import{u as a,d as o}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function s(){const{t:r}=a(),e=[{id:"calculator",title:r("Калькулятор"),icon:"calculate",desc:r("Науковий калькулятор з історією")},{id:"converter",title:r("Конвертер величин"),icon:"swap_horiz",desc:r("Довжина, вага, температура, тощо")},{id:"random",title:r("Випадкові числа"),icon:"casino",desc:r("Генератор випадкових чисел і вибор")},{id:"password",title:r("Генератор паролів"),icon:"vpn_key",desc:r("Безпечні паролі з налаштуваннями")},{id:"pomodoro",title:r("Помідоро-таймер"),icon:"timer",desc:r("Фокус-таймер з налаштуваннями")}];return o("div",{class:"tools-page",children:[o("header",{class:"page-header",children:[o("h1",{class:"page-title",children:r("Інструменти")}),o("p",{class:"page-subtitle",children:r("Корисні утиліти для щоденного використання")})]}),o("div",{class:"tools-grid",children:e.map(i=>o("a",{href:`/tools/${i.id}`,class:"tool-card",children:[o("div",{class:"tool-icon",children:o("svg",{viewBox:"0 0 24 24",width:"28",height:"28","aria-hidden":"true",children:o("use",{href:`/icons.svg#${i.icon}`})})}),o("h3",{class:"tool-title",children:i.title}),o("p",{class:"tool-desc",children:i.desc})]},i.id))}),o("style",{jsx:!0,children:`
        .tools-page {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .tools-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-4);
          flex: 1;
        }
        .tool-card {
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
        .tool-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-primary);
        }
        .tool-icon {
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
        .tool-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-2);
        }
        .tool-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin: 0;
          flex: 1;
        }
      `})]})}export{s as Tools,s as default};

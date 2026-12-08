import{u as c,r as s,d as e}from"./vendor-ui-BvnFKDfT.js";import"./vendor-preact-BH6m2uyz.js";function d(){const{t:r}=c(),t=s.auth.value.isLoggedIn,o=[{icon:"code",title:r("Python майданчик"),desc:r("Інтерактивний редактор з Pyodide, turtle, tkinter"),path:"/python"},{icon:"school",title:r("Курс Python"),desc:r("54 уроки від print() до класів"),path:"/course"},{icon:"assignment",title:r("Задачі"),desc:r("42 задачі з автоперевіркою"),path:"/tasks"},{icon:"calendar_today",title:r("Щодня"),desc:r("Єжеденні виклики та рейтинги"),path:"/daily"},{icon:"storefront",title:r("Магазинчик модулів"),desc:r("33+ PyPI пакети + Pyodide"),path:"/modules"},{icon:"sports_esports",title:r("12 ігор"),desc:r("Змійка, 2048, Сапер, Пам'ять..."),path:"/games"}],i=t?[{label:r("Останній урок"),value:"Функції",time:"2 год назад"},{label:r("Остання задача"),value:"Фібоначчі",time:"5 год назад"},{label:r("Остання гра"),value:"2048: 4096",time:"вчора"}]:[];return e("div",{class:"home-page",children:[e("header",{class:"hero",children:[e("div",{class:"hero-content",children:[e("h1",{class:"hero-title",children:"python-copier"}),e("p",{class:"hero-subtitle",children:r("Вчись, грай, кодуй — усе в браузері")}),e("div",{class:"hero-actions",children:[e("a",{href:"/python",class:"btn btn-primary btn-lg",children:[e("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:e("use",{href:"/icons.svg#play_arrow"})}),r("Спробувати Python")]}),e("a",{href:"/course",class:"btn btn-secondary btn-lg",children:[e("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:e("use",{href:"/icons.svg#school"})}),r("Почати курс")]})]})]}),e("div",{class:"hero-visual",children:e("div",{class:"code-preview",children:[e("div",{class:"code-header",children:[e("span",{class:"code-filename",children:"hello.py"}),e("span",{class:"code-language",children:"Python"})]}),e("pre",{children:e("code",{children:`def greet(name: str) -> str:
    return f"Привіт, {name}! 🐍"

print(greet("Світ"))`})})]})})]}),e("section",{class:"features-section",children:[e("h2",{class:"section-title",children:r("Можливості")}),e("div",{class:"features-grid",children:o.map(a=>e("a",{href:a.path,class:"feature-card",children:[e("div",{class:"feature-icon",children:e("svg",{viewBox:"0 0 24 24",width:"28",height:"28","aria-hidden":"true",children:e("use",{href:`/icons.svg#${a.icon}`})})}),e("h3",{class:"feature-title",children:a.title}),e("p",{class:"feature-desc",children:a.desc})]},a.title))})]}),t&&i.length>0&&e("section",{class:"activity-section",children:[e("div",{class:"section-header",children:[e("h2",{class:"section-title",children:r("Остання активність")}),e("a",{href:"/profile",class:"btn btn-ghost btn-sm",children:r("Усе")})]}),e("div",{class:"activity-list",children:i.map(a=>e("div",{class:"activity-item",children:[e("div",{class:"activity-info",children:[e("span",{class:"activity-label",children:a.label}),e("span",{class:"activity-value",children:a.value})]}),e("time",{class:"activity-time",children:a.time})]},a.label))})]}),e("footer",{class:"page-footer",children:[e("p",{children:r("python-copier v2.0.0-dev — MIT License")}),e("p",{children:[e("a",{href:"https://github.com/nothing12-glitch/python-copier",target:"_blank",rel:"noopener",children:"GitHub"})," | ",e("a",{href:"/help",children:r("Допомога")})," | ",e("a",{href:"/feedback",children:r("Відгуки")})]})]}),e("style",{jsx:!0,children:`
        .home-page {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-8);
          align-items: center;
          padding: var(--space-12) var(--space-6);
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }
        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 var(--space-4);
          line-height: 1.1;
        }
        .hero-subtitle {
          font-size: var(--font-size-xl);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-8);
          max-width: 500px;
        }
        .hero-actions {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
        }
        .code-preview {
          background: var(--color-bg-tertiary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .code-header {
          display: flex;
          justify-content: space-between;
          padding: var(--space-2) var(--space-4);
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border);
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }
        .code-preview pre {
          margin: 0;
          padding: var(--space-4);
          overflow: auto;
        }
        .code-preview code {
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
        }
        .features-section,
        .activity-section {
          padding: var(--space-8) var(--space-6);
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }
        .section-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin: 0 0 var(--space-6);
        }
        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-4);
        }
        .feature-card {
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
        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-primary);
        }
        .feature-icon {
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
        .feature-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin: 0 0 var(--space-2);
        }
        .feature-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin: 0;
          line-height: var(--line-height-relaxed);
        }
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }
        .activity-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
        }
        .activity-info {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }
        .activity-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }
        .activity-value {
          font-size: var(--font-size-base);
          font-weight: 500;
          color: var(--color-text-primary);
        }
        .activity-time {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          white-space: nowrap;
        }
        .page-footer {
          margin-top: auto;
          padding: var(--space-8) var(--space-6);
          text-align: center;
          color: var(--color-text-tertiary);
          font-size: var(--font-size-sm);
          border-top: 1px solid var(--color-border);
        }
        .page-footer a {
          color: var(--color-text-secondary);
        }
        .page-footer a:hover {
          color: var(--color-primary);
        }

        @media (max-width: 768px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-subtitle {
            max-width: none;
          }
          .hero-actions {
            justify-content: center;
          }
          .hero-visual {
            order: -1;
            max-width: 400px;
            margin: 0 auto;
          }
        }
      `})]})}export{d as Home,d as default};

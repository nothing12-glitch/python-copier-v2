import{u as v,r as g,d as e}from"./vendor-ui-BvnFKDfT.js";import{a as l,S as d}from"./vendor-preact-BH6m2uyz.js";import{p as f}from"./pyodide-manager-DxHfBbig.js";function b(){const{t}=v(),o=l(`print("Привіт, python-copier v2! 🐍")

# Спробуйте:
import numpy as np
arr = np.array([1, 2, 3])
print(arr * 2)`),i=l([]),n=l(!1),c=async()=>{n.value=!0,i.value=[`${t("Запуск...")}`];try{const r=await f.runCode(o.value);i.value=[...r.lines.filter(a=>a.type==="stdout").map(a=>a.text),...r.lines.filter(a=>a.type==="stderr").map(a=>`⚠ ${a.text}`)],r.error&&(i.value=[...i.value,`❌ ${r.error}`])}catch(r){i.value=[`❌ ${r instanceof Error?r.message:"Помилка"}`]}finally{n.value=!1}},u=()=>{o.value=""},p=()=>{i.value=[]},h=r=>{const a=r.target;o.value=a.value},s=g.pyodide.value;return e("div",{class:"playground",children:[e("header",{class:"page-header",children:[e("div",{children:[e("h1",{class:"page-title",children:t("Python майданчик")}),e("p",{class:"page-subtitle",children:t("Запускайте Python код прямо в браузері")})]}),e("div",{class:"page-actions",children:[e("button",{class:"btn btn-secondary",onClick:u,children:[e("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:e("use",{href:"/icons.svg#delete"})}),t("Очистити")]}),e("button",{class:"btn btn-primary",onClick:c,disabled:n.value,children:n.value?e(d,{children:[e("span",{class:"spinner"})," ",t("Запуск...")]}):e(d,{children:[e("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:e("use",{href:"/icons.svg#play_arrow"})}),t("Запустити")]})})]})]}),e("div",{class:"playground-grid",children:[e("div",{class:"editor-pane",children:[e("div",{class:"editor-toolbar",children:[e("span",{class:"editor-title",children:t("Редактор")}),e("div",{class:"editor-status",children:[e("span",{class:`status-dot ${s.initialized?"ready":""}`}),e("span",{children:s.initialized?t("Готово"):t("Завантаження...")})]})]}),e("textarea",{class:"editor-textarea",value:o.value,onInput:h,spellcheck:!1,placeholder:t("Ваш Python код..."),"aria-label":t("Python код")})]}),e("div",{class:"output-pane",children:[e("div",{class:"output-header",children:[e("span",{class:"output-title",children:t("Консоль")}),e("button",{class:"btn btn-ghost btn-sm",onClick:p,children:[e("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",children:e("use",{href:"/icons.svg#delete"})}),t("Очистити")]})]}),e("div",{class:"output-content",children:i.value.length===0?e("div",{class:"output-empty",children:[e("svg",{viewBox:"0 0 24 24",width:"48",height:"48","aria-hidden":"true",style:{opacity:.3},children:e("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z",fill:"currentColor"})}),e("p",{children:t("Результати виконання коду з'явлються тут")})]}):e("pre",{class:"output-text",children:i.value.join(`
`)})})]})]}),e("style",{jsx:!0,children:`
        .playground {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .playground-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
          flex: 1;
          min-height: 0;
        }
        .editor-pane,
        .output-pane {
          display: flex;
          flex-direction: column;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .editor-toolbar,
        .output-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-tertiary);
          border-bottom: 1px solid var(--color-border);
        }
        .editor-title,
        .output-title {
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--color-text-secondary);
        }
        .editor-status {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--color-text-tertiary);
        }
        .status-dot.ready {
          background: var(--color-success);
        }
        .editor-textarea {
          flex: 1;
          padding: var(--space-4);
          background: var(--color-bg-primary);
          border: none;
          color: var(--color-text-primary);
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          resize: none;
          outline: none;
        }
        .editor-textarea::placeholder {
          color: var(--color-text-tertiary);
        }
        .output-content {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-4);
        }
        .output-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          min-height: 200px;
          color: var(--color-text-tertiary);
          text-align: center;
          gap: var(--space-3);
        }
        .output-empty p {
          margin: 0;
          font-size: var(--font-size-sm);
        }
        .output-text {
          margin: 0;
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          white-space: pre-wrap;
          word-break: break-word;
        }

        @media (max-width: 768px) {
          .playground-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}export{b as Playground,b as default};

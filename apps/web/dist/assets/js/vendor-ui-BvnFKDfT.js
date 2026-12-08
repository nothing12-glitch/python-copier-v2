import{l as B,y as g,u as P,h as N,R as q,a as m,L as M,S as I}from"./vendor-preact-BH6m2uyz.js";var D=0;function a(r,e,n,t,o,l){e||(e={});var u,c,d=e;if("ref"in d)for(c in d={},e)c=="ref"?u=e[c]:d[c]=e[c];var p={type:r,props:d,key:n,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--D,__i:-1,__u:0,__source:o,__self:l};if(typeof r=="function"&&(u=r.defaultProps))for(c in u)d[c]===void 0&&(d[c]=u[c]);return B.vnode&&B.vnode(p),p}class T{listeners=new Map;on(e,n){const t=this.listeners.get(e)||new Set;return t.add(n),this.listeners.set(e,t),()=>this.off(e,n)}off(e,n){const t=this.listeners.get(e);t&&(t.delete(n),t.size===0&&this.listeners.delete(e))}emit(e,n){const t=this.listeners.get(e);if(t)for(const o of t)try{o(n)}catch(l){console.error(`EventBus error in "${e}":`,l)}}once(e){return new Promise(n=>{const t=this.on(e,o=>{t(),n(o)})})}clear(){this.listeners.clear()}}const x=new T;class H{store=new Map;prefix;constructor(e){this.prefix=`plugin:${e}:`}get(e){return this.store.get(this.prefix+e)}set(e,n){this.store.set(this.prefix+e,n)}delete(e){this.store.delete(this.prefix+e)}clear(){for(const e of this.store.keys())e.startsWith(this.prefix)&&this.store.delete(e)}}class U{plugins=new Map;codeRunners=new Map;uiPanels=new Map;menuItems=new Map;commands=new Map;eventBus;constructor(e){this.eventBus=e}async register(e){if(this.plugins.has(e.name))throw new Error(`Plugin "${e.name}" already registered`);for(const t of e.requires||[])if(!this.plugins.has(t))throw new Error(`Plugin "${e.name}" requires "${t}" which is not installed`);const n={registerCodeRunner:(t,o)=>this.codeRunners.set(t,o),registerUIPanel:t=>this.uiPanels.set(t.id,t),registerMenuItem:t=>this.menuItems.set(t.id,t),registerCommand:t=>this.commands.set(t.id,t),store:new H(e.name),events:this.eventBus};this.plugins.set(e.name,e),await e.install(n),this.eventBus.emit("plugin:install",{name:e.name})}async unregister(e){const n=this.plugins.get(e);if(n){n.uninstall&&await n.uninstall();for(const[t,o]of this.codeRunners)o.name===e&&this.codeRunners.delete(t);for(const[t,o]of this.uiPanels)o.id.startsWith(e)&&this.uiPanels.delete(t);for(const[t,o]of this.menuItems)o.id.startsWith(e)&&this.menuItems.delete(t);for(const[t,o]of this.commands)o.id.startsWith(e)&&this.commands.delete(t);this.plugins.delete(e),this.eventBus.emit("plugin:uninstall",{name:e})}}getPlugin(e){return this.plugins.get(e)}getAllPlugins(){return Array.from(this.plugins.values())}get(e){return this.getPlugin(e)}getAll(){return this.getAllPlugins()}getCodeRunner(e){return this.codeRunners.get(e)}getCodeRunners(){return this.getAllCodeRunners()}getAllCodeRunners(){return Array.from(this.codeRunners.values())}getUIPanels(){return Array.from(this.uiPanels.values())}getMenuItems(){return Array.from(this.menuItems.values())}getCommands(){return Array.from(this.commands.values())}}const me=new U(new T),W={user:null,isLoggedIn:!1,token:null,login:async()=>{},loginWithGitHub:()=>{},logout:()=>{},adoptCloud:async()=>!1,restoreSession:async()=>{}},f=g(W),G={theme:"auto",language:"uk",focusMode:!1,sidebarOpen:!0,toasts:[],addToast:()=>{},removeToast:()=>{},setTheme:()=>{},setLanguage:()=>{},toggleFocusMode:()=>{},toggleSidebar:()=>{}},i=g(G),X={initialized:!1,loading:!1,error:null,version:null,packages:[]},Y=g(X),J={xp:0,league:0,daysWithBonus:0,monthlyStats:{}},V=g(J),Q={currentLesson:null,completedLessons:new Set,lessonProgress:{},startLesson:()=>{},completeLesson:()=>{},getProgress:()=>{}},K=g(Q),Z={tasks:[],completedTasks:new Set,submissions:[],loadTasks:async()=>{},submitTask:async()=>({taskCode:"",code:"",passed:!1,tests:[],executionTime:0,submittedAt:0})},ee=g(Z),ae={modules:[],installedModules:new Set,loadModules:async()=>{},installModule:async()=>{},uninstallModule:async()=>{}},re=g(ae),te={scores:new Map,highScores:new Map,recordScore:()=>{},getHighScore:()=>{}},oe=g(te),ne={avatar:"",background:"",displayName:"",stats:{},achievements:new Set,updateAvatar:()=>{},updateBackground:()=>{},updateDisplayName:()=>{},incrementStat:()=>{},unlockAchievement:()=>{}},ie=g(ne),v={auth:f,ui:i,pyodide:Y,season:V,course:K,tasks:ee,modules:re,games:oe,profile:ie};function se(){i.value={...i.value,addToast:r=>{const e=crypto.randomUUID();i.value={...i.value,toasts:[...i.value.toasts,{...r,id:e}]},setTimeout(()=>i.value.removeToast(e),r.duration||5e3)},removeToast:r=>{i.value={...i.value,toasts:i.value.toasts.filter(e=>e.id!==r)}},setTheme:r=>{i.value={...i.value,theme:r},typeof document<"u"&&document.documentElement.setAttribute("data-theme",r),typeof localStorage<"u"&&localStorage.setItem("theme",r)},setLanguage:r=>{i.value={...i.value,language:r},typeof localStorage<"u"&&localStorage.setItem("language",r),x.emit("language:change",{lang:r})},toggleFocusMode:()=>{i.value={...i.value,focusMode:!i.value.focusMode},typeof document<"u"&&document.body.classList.toggle("focus-mode",i.value.focusMode)},toggleSidebar:()=>{i.value={...i.value,sidebarOpen:!i.value.sidebarOpen}}},f.value={...f.value,login:async r=>{const e={id:"1",handle:r.handle,displayName:r.handle,avatar:"",background:"",isCloud:!1,createdAt:Date.now(),updatedAt:Date.now()};f.value={...f.value,user:e,isLoggedIn:!0,token:"local-token"},typeof localStorage<"u"&&(localStorage.setItem("auth_token","local-token"),localStorage.setItem("auth_user",JSON.stringify(e))),x.emit("user:login",{user:e})},loginWithGitHub:r=>{typeof window<"u"&&(window.location.href=`/api/oauth/github/start?return=${encodeURIComponent(r||"/")}`)},logout:()=>{f.value={...f.value,user:null,isLoggedIn:!1,token:null},typeof localStorage<"u"&&(localStorage.removeItem("auth_token"),localStorage.removeItem("auth_user")),x.emit("user:logout",void 0)},adoptCloud:async()=>!1,restoreSession:async()=>{}}}se();const z=new Map;let S="uk",w={},le=["uk","en","tr","de","pl","es","fr","it","pt","nl","sv","cs","hu","ro","el","id","hi","zh","ja","ko"];function j(r,e={}){return r.replace(/\{(\w+)\}/g,(n,t)=>String(e[t]??`{${t}}`))}function ce(r,e={}){const n=[];let t=r,o;const l=/\{(\w+)\}/g;let u=0;for(;(o=l.exec(r))!==null;){const c=o[1],d=String(e[c]??`{${c}}`);o.index>u&&n.push({key:"",value:r.slice(u,o.index)}),n.push({key:c,value:d}),u=o.index+o[0].length}return u<r.length&&n.push({key:"",value:r.slice(u)}),t=j(r,e),{text:t,parts:n}}async function _(r){if(z.has(r))return z.get(r);try{const e=await fetch(`/locales/${r}.json`);if(!e.ok)throw new Error(`Failed to load ${r}`);const n=await e.json();return z.set(r,n),n}catch{return r!=="en"?_("en"):{}}}const k=g({locale:"uk",messages:{},availableLocales:[],isReady:!1,setLocale:async()=>{},t:r=>r,tRich:r=>({text:r,parts:[]})});async function be(r="uk"){S=r,w=await _(r),k.value={locale:S,messages:w,availableLocales:le,isReady:!0,setLocale:async e=>{const n=await _(e);S=e,w=n,k.value={...k.value,locale:e,messages:n},typeof localStorage<"u"&&localStorage.setItem("language",e),typeof document<"u"&&(document.documentElement.lang=e)},t:(e,n)=>{const t=w[e]||e;return j(t,n||{})},tRich:(e,n)=>{const t=w[e]||e;return ce(t,n)}}}function A(){const r=k.value;return{t:r.t,tRich:r.tRich,locale:r.locale,setLocale:r.setLocale,isReady:r.isReady}}const L=new Set,R=new Map;function de(r){for(const e of L)e(r)}function ue(r="/"){return{navigate(e,n){typeof window<"u"&&(n?.replace?window.history.replaceState(null,"",r+e):window.history.pushState(null,"",r+e),de(e))},subscribe(e){return L.add(e),()=>L.delete(e)},getRoutes(){return Array.from(R.values())},registerRoute(e){R.set(e.path,e)}}}const he=ue();function we({children:r,base:e="/"}){const[n,t]=P();return N(()=>he.subscribe(l=>{t(l,{replace:!0})}),[t]),a(q,{base:e,children:r})}const ye=[{id:"home",label:"Головна",icon:"home",path:"/",section:"navigation"},{id:"playground",label:"Python",icon:"code",path:"/python",section:"navigation",requiresPyodide:!0},{id:"course",label:"Курс",icon:"school",path:"/course",section:"navigation"},{id:"tasks",label:"Задачі",icon:"assignment",path:"/tasks",section:"navigation"},{id:"daily",label:"Щодня",icon:"calendar_today",path:"/daily",section:"navigation"},{id:"modules",label:"Магазинчик",icon:"storefront",path:"/modules",section:"navigation"},{id:"games",label:"Ігри",icon:"sports_esports",path:"/games",section:"navigation"},{id:"profile",label:"Профіль",icon:"person",path:"/profile",section:"account",requiresAuth:!0},{id:"achievements",label:"Досягнення",icon:"emoji_events",path:"/achievements",section:"account"},{id:"settings",label:"Налаштування",icon:"settings",path:"/settings",section:"account"},{id:"tools",label:"Інструменти",icon:"build",path:"/tools",section:"tools"},{id:"help",label:"Допомога",icon:"help",path:"/help",section:"tools"}],pe=[{id:"home",label:"Головна",icon:"home",path:"/",section:"navigation"},{id:"playground",label:"Python",icon:"code",path:"/python",section:"navigation",requiresPyodide:!0},{id:"course",label:"Курс",icon:"school",path:"/course",section:"navigation"},{id:"tasks",label:"Задачі",icon:"assignment",path:"/tasks",section:"navigation"},{id:"daily",label:"Щодня",icon:"calendar_today",path:"/daily",section:"navigation"},{id:"modules",label:"Магазинчик",icon:"storefront",path:"/modules",section:"navigation"},{id:"games",label:"Ігри",icon:"sports_esports",path:"/games",section:"navigation"},{id:"profile",label:"Профіль",icon:"person",path:"/profile",section:"account",requiresAuth:!0},{id:"achievements",label:"Досягнення",icon:"emoji_events",path:"/achievements",section:"account"},{id:"settings",label:"Налаштування",icon:"settings",path:"/settings",section:"account"},{id:"tools",label:"Інструменти",icon:"build",path:"/tools",section:"tools"},{id:"help",label:"Допомога",icon:"help",path:"/help",section:"tools"}],ve={navigation:{label:"Навігація",order:1},account:{label:"Акаунт",order:2},tools:{label:"Інструменти",order:3}};function xe(r){const{t:e}=A(),[n]=P(),t=r.navItems||pe,o=r.sections||ve,l=m(r.isCollapsed||!i.value.sidebarOpen),u=()=>{i.value.toggleSidebar(),l.value=!i.value.sidebarOpen,r.onToggle?.()},c=Object.keys(o).sort((d,p)=>o[d].order-o[p].order);return a("aside",{class:"sidebar","aria-label":e("Навігація"),children:[a("div",{class:"sidebar-header",children:[a(M,{href:"/",class:"logo",title:e("python-copier"),children:[a("svg",{viewBox:"0 0 32 32",class:"logo-icon","aria-hidden":"true",children:[a("rect",{x:"2",y:"2",width:"28",height:"28",rx:"6",fill:"var(--color-primary)"}),a("text",{x:"16",y:"22","text-anchor":"middle",fill:"white","font-size":"16","font-weight":"bold",children:"🐍"})]}),!l.value&&a("span",{class:"logo-text",children:"python-copier"})]}),a("button",{class:"sidebar-toggle",onClick:u,"aria-label":l.value?e("Розгорнути меню"):e("Згорнути меню"),"aria-expanded":!l.value,children:a("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:a("path",{d:"M3 12h18M3 6h18M3 18h18",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})})})]}),a("nav",{class:"sidebar-nav",role:"navigation",children:c.map(d=>{const p=t.filter(h=>h.section===d),C=o[d],y=p.filter(h=>!(h.requiresAuth&&!v.auth.value.isLoggedIn));return y.length===0?null:a("div",{class:"nav-section",children:[!l.value&&a("div",{class:"nav-section-title",children:e(C.label)}),a("ul",{class:"nav-list",role:"list",children:y.map(h=>a("li",{class:"nav-item",children:a(M,{href:h.path,class:`nav-link ${n===h.path?"active":""}`,title:l.value?e(h.label):void 0,"aria-current":n===h.path?"page":void 0,children:[a("span",{class:"nav-icon","aria-hidden":"true",children:a("svg",{viewBox:"0 0 24 24",width:"24",height:"24",children:a("use",{href:`/icons.svg#${h.icon}`})})}),!l.value&&a(I,{children:[a("span",{class:"nav-label",children:e(h.label)}),h.badge&&a("span",{class:"nav-badge",children:h.badge})]})]})},h.id))})]},d)})}),a("div",{class:"sidebar-footer",children:[!l.value&&a("div",{class:"user-preview",hidden:!v.auth.value.isLoggedIn,children:a(M,{href:"/profile",class:"user-link",children:[a("img",{src:v.auth.value.user?.avatar||"/default-avatar.svg",alt:"",class:"user-avatar"}),a("span",{class:"user-name",children:v.auth.value.user?.displayName||e("Гість")})]})}),a("div",{class:"version-info",hidden:l.value,children:"v2.0.0-dev"})]}),a("style",{jsx:!0,children:`
        .sidebar {
          width: var(--sidebar-width, 260px);
          min-width: var(--sidebar-width, 260px);
          background: var(--color-bg-secondary);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          transition: width 0.3s ease, min-width 0.3s ease;
          z-index: 100;
        }
        .sidebar-collapsed .sidebar {
          width: var(--sidebar-collapsed-width, 72px);
          min-width: var(--sidebar-collapsed-width, 72px);
        }
        .sidebar-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }
        .logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          text-decoration: none;
          color: var(--color-text-primary);
        }
        .logo-text {
          font-weight: 600;
          font-size: var(--font-size-lg);
          white-space: nowrap;
          overflow: hidden;
        }
        .sidebar-toggle {
          margin-left: auto;
          padding: var(--space-1);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: background 0.2s;
        }
        .sidebar-toggle:hover {
          background: var(--color-bg-tertiary);
        }
        .sidebar-nav {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-3) 0;
        }
        .nav-section {
          margin-bottom: var(--space-4);
        }
        .nav-section-title {
          padding: 0 var(--space-4) var(--space-2);
          font-size: var(--font-size-xs);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-text-tertiary);
          white-space: nowrap;
          overflow: hidden;
        }
        .nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-item {
          margin: 0;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-2) var(--space-4);
          color: var(--color-text-secondary);
          text-decoration: none;
          border-radius: 0;
          transition: background 0.2s, color 0.2s;
          white-space: nowrap;
        }
        .nav-link:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .nav-link.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
          font-weight: 500;
        }
        .nav-icon {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
        }
        .nav-label {
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .nav-badge {
          font-size: var(--font-size-xs);
          padding: 0 var(--space-1);
          background: var(--color-primary);
          color: white;
          border-radius: var(--radius-full);
        }
        .sidebar-footer {
          padding: var(--space-4);
          border-top: 1px solid var(--color-border);
        }
        .user-preview {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2);
          margin-bottom: var(--space-2);
        }
        .user-link {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          text-decoration: none;
          color: var(--color-text-primary);
        }
        .user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        .user-name {
          font-size: var(--font-size-sm);
          font-weight: 500;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .version-info {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
          text-align: center;
        }
      `})]})}function ke(r){const{t:e,locale:n,setLocale:t}=A(),o=r.router,l=m(!1),u=m(""),c=m(!1),d=m(!1),p=m(!1),C=[{code:"uk",name:"English",native:"Українська"},{code:"en",name:"English",native:"English"},{code:"tr",name:"Turkish",native:"Türkçe"},{code:"de",name:"German",native:"Deutsch"},{code:"pl",name:"Polish",native:"Polski"},{code:"es",name:"Spanish",native:"Español"},{code:"fr",name:"French",native:"Français"},{code:"it",name:"Italian",native:"Italiano"},{code:"pt",name:"Portuguese",native:"Português"},{code:"nl",name:"Dutch",native:"Nederlands"},{code:"sv",name:"Swedish",native:"Svenska"},{code:"cs",name:"Czech",native:"Čeština"},{code:"hu",name:"Hungarian",native:"Magyar"},{code:"ro",name:"Romanian",native:"Română"},{code:"el",name:"Greek",native:"Ελληνικά"},{code:"id",name:"Indonesian",native:"Bahasa Indonesia"},{code:"hi",name:"Hindi",native:"हिन्दी"},{code:"zh",name:"Chinese",native:"中文"},{code:"ja",name:"Japanese",native:"日本語"},{code:"ko",name:"Korean",native:"한국어"}],y=[{value:"auto",label:e("Авто"),icon:"brightness_auto"},{value:"light",label:e("Світла"),icon:"light_mode"},{value:"dark",label:e("Темна"),icon:"dark_mode"}],h=s=>{s.preventDefault();const b=u.value.trim();b&&x.emit("toast:show",{type:"info",title:e("Пошук"),message:e("Глобальний пошук: {query}",{query:b})}),l.value=!1},$=s=>{i.value.setTheme(s),d.value=!1},E=s=>{t(s),c.value=!1},O=()=>{v.auth.value.loginWithGitHub?.(window.location.pathname)},F=()=>{v.auth.value.logout(),p.value=!1,o?.navigate("/")};return a("header",{class:"top-bar",onClick:s=>{const b=s.target;b&&!b.closest(".top-bar")&&(l.value=!1,c.value=!1,d.value=!1,p.value=!1)},children:[a("div",{class:"top-bar-left",children:[a("button",{class:"menu-toggle",onClick:()=>i.value.toggleSidebar(),"aria-label":e("Меню"),"aria-expanded":i.value.sidebarOpen,children:a("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:a("path",{d:"M3 12h18M3 6h18M3 18h18",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})})}),a("form",{class:"search-form",onSubmit:h,children:a("label",{class:"search-wrapper",children:[a("svg",{class:"search-icon",viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:[a("circle",{cx:"11",cy:"11",r:"8",stroke:"currentColor","stroke-width":"2",fill:"none"}),a("path",{d:"M21 21l-4.35-4.35",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})]}),a("input",{type:"search",class:"search-input",placeholder:e("Пошук... (/)"),value:u.value,onInput:s=>{u.value=s.target.value},onFocus:()=>l.value=!0,"aria-label":e("Пошук"),autoComplete:"off"}),l.value&&u.value&&a("button",{type:"button",class:"search-clear",onClick:()=>u.value="","aria-label":e("Очистити"),children:a("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",children:a("path",{d:"M18 6L6 18M6 6l12 12",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})})})]})})]}),a("div",{class:"top-bar-center",children:a("h1",{class:"page-title",children:e("python-copier")})}),a("div",{class:"top-bar-right",children:a("div",{class:"top-bar-actions",children:[a("div",{class:"dropdown",children:[a("button",{class:"icon-btn",onClick:()=>d.value=!d.value,"aria-label":e("Тема"),"aria-expanded":d.value,"aria-haspopup":"true",children:a("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[a("circle",{cx:"12",cy:"12",r:"5",stroke:"currentColor","stroke-width":"2",fill:"none"}),a("path",{d:"M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})]})}),d.value&&a("div",{class:"dropdown-menu",role:"menu",children:y.map(s=>a("button",{class:`dropdown-item ${i.value.theme===s.value?"active":""}`,role:"menuitemradio","aria-checked":i.value.theme===s.value,onClick:()=>$(s.value),children:[a("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:a("use",{href:`/icons.svg#${s.icon}`})}),a("span",{children:s.label}),i.value.theme===s.value&&a("svg",{viewBox:"0 0 24 24",width:"18",height:"18",class:"check-icon","aria-hidden":"true",children:a("path",{d:"M20 6L9 17l-5-5",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",fill:"none"})})]},s.value))})]}),a("div",{class:"dropdown",children:[a("button",{class:"icon-btn",onClick:()=>c.value=!c.value,"aria-label":e("Мова"),"aria-expanded":c.value,"aria-haspopup":"true",children:a("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:a("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z",fill:"currentColor"})})}),c.value&&a("div",{class:"dropdown-menu dropdown-menu-lg",role:"menu",children:[a("input",{type:"search",class:"dropdown-search",placeholder:e("Пошук мови..."),onInput:s=>{},"aria-label":e("Пошук мови")}),a("div",{class:"dropdown-divider"}),C.map(s=>a("button",{class:`dropdown-item ${n===s.code?"active":""}`,role:"menuitemradio","aria-checked":n===s.code,onClick:()=>E(s.code),children:[a("span",{class:"lang-name",children:s.native}),a("span",{class:"lang-code",children:s.name}),n===s.code&&a("svg",{viewBox:"0 0 24 24",width:"18",height:"18",class:"check-icon","aria-hidden":"true",children:a("path",{d:"M20 6L9 17l-5-5",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",fill:"none"})})]},s.code))]})]}),a("button",{class:"icon-btn",onClick:()=>i.value.toggleFocusMode(),"aria-label":e("Режим фокусу"),"aria-pressed":i.value.focusMode,title:i.value.focusMode?e("Вихід з режиму фокусу (Esc)"):e("Режим фокусу (Ctrl+Shift+F)"),children:a("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:a("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 1.1-.9 2-2 2H8c0-2.21 1.79-4 4-4z",fill:"currentColor"})})}),a("div",{class:"dropdown",children:[a("button",{class:"icon-btn user-btn",onClick:()=>p.value=!p.value,"aria-label":v.auth.value.isLoggedIn?e("Меню користувача"):e("Увійти"),"aria-expanded":p.value,"aria-haspopup":"true",children:v.auth.value.isLoggedIn?a("img",{src:v.auth.value.user?.avatar||"/default-avatar.svg",alt:"",class:"user-avatar-top"}):a("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:a("path",{d:"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",fill:"currentColor"})})}),p.value&&a("div",{class:"dropdown-menu dropdown-menu-user",role:"menu",children:v.auth.value.isLoggedIn?a(I,{children:[a("div",{class:"dropdown-user-info",children:[a("img",{src:v.auth.value.user?.avatar||"/default-avatar.svg",alt:"",class:"dropdown-avatar"}),a("div",{class:"dropdown-user-details",children:[a("span",{class:"dropdown-user-name",children:v.auth.value.user?.displayName}),a("span",{class:"dropdown-user-handle",children:["@",v.auth.value.user?.handle]})]})]}),a("div",{class:"dropdown-divider"}),a("button",{class:"dropdown-item",role:"menuitem",onClick:()=>o?.navigate("/profile"),children:[a("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:a("use",{href:"/icons.svg#person"})}),a("span",{children:e("Профіль")})]}),a("button",{class:"dropdown-item",role:"menuitem",onClick:()=>o?.navigate("/settings"),children:[a("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:a("use",{href:"/icons.svg#settings"})}),a("span",{children:e("Налаштування")})]}),a("button",{class:"dropdown-item",role:"menuitem",onClick:()=>o?.navigate("/achievements"),children:[a("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:a("use",{href:"/icons.svg#emoji_events"})}),a("span",{children:e("Досягнення")})]}),a("div",{class:"dropdown-divider"}),a("button",{class:"dropdown-item danger",role:"menuitem",onClick:F,children:[a("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:a("use",{href:"/icons.svg#logout"})}),a("span",{children:e("Вийти")})]})]}):a(I,{children:a("div",{class:"dropdown-guest",children:[a("p",{children:e("Увійдіть, щоб синхронізувати прогрес")}),a("button",{class:"btn btn-primary btn-block",onClick:O,children:[a("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:a("use",{href:"/icons.svg#login"})}),a("span",{children:e("Увійти через GitHub")})]})]})})})]})]})}),a("style",{jsx:!0,children:`
        .top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: var(--top-bar-height, 56px);
          padding: 0 var(--space-4);
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 50;
          gap: var(--space-4);
        }
        .top-bar-left,
        .top-bar-right {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .top-bar-center {
          flex: 1;
          display: flex;
          justify-content: center;
        }
        .page-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--color-text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .menu-toggle {
          display: none;
          padding: var(--space-2);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
        }
        .menu-toggle:hover {
          background: var(--color-bg-tertiary);
        }
        .search-form {
          flex: 1;
          max-width: 400px;
        }
        .search-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          width: 100%;
        }
        .search-icon {
          position: absolute;
          left: var(--space-3);
          color: var(--color-text-tertiary);
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          padding: var(--space-2) var(--space-3) var(--space-2) var(--space-10);
          background: var(--color-bg-tertiary);
          border: 1px solid transparent;
          border-radius: var(--radius-full);
          color: var(--color-text-primary);
          font-size: var(--font-size-sm);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .search-input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px var(--color-primary-light);
        }
        .search-clear {
          position: absolute;
          right: var(--space-2);
          padding: var(--space-1);
          background: transparent;
          border: none;
          color: var(--color-text-tertiary);
          cursor: pointer;
          border-radius: var(--radius-full);
        }
        .search-clear:hover {
          background: var(--color-bg-secondary);
          color: var(--color-text-primary);
        }
        .top-bar-actions {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }
        .icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .icon-btn:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .user-btn {
          padding: 2px;
        }
        .user-avatar-top {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        .dropdown {
          position: relative;
        }
        .dropdown-menu {
          position: absolute;
          top: calc(100% + var(--space-2));
          right: 0;
          min-width: 200px;
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          padding: var(--space-2);
          z-index: 100;
          animation: dropdown-in 0.15s ease;
        }
        @keyframes dropdown-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dropdown-menu-lg {
          min-width: 280px;
          max-height: 400px;
          overflow-y: auto;
        }
        .dropdown-search {
          width: 100%;
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-tertiary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          font-size: var(--font-size-sm);
          margin-bottom: var(--space-2);
        }
        .dropdown-divider {
          height: 1px;
          background: var(--color-border);
          margin: var(--space-2) 0;
        }
        .dropdown-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: var(--space-2) var(--space-3);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          font-size: var(--font-size-sm);
          cursor: pointer;
          text-align: left;
          gap: var(--space-3);
        }
        .dropdown-item:hover {
          background: var(--color-bg-tertiary);
        }
        .dropdown-item.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
          font-weight: 500;
        }
        .dropdown-item.danger {
          color: var(--color-error);
        }
        .dropdown-item.danger:hover {
          background: var(--color-error-light);
        }
        .check-icon {
          color: var(--color-primary);
          flex-shrink: 0;
        }
        .lang-name {
          flex: 1;
          text-align: left;
        }
        .lang-code {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
        .dropdown-user-info {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-2);
        }
        .dropdown-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover.
        }
        .dropdown-user-details {
          display: flex;
          flex-direction: column;
        }
        .dropdown-user-name {
          font-weight: 500;
        }
        .dropdown-user-handle {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
        .dropdown-guest {
          padding: var(--space-4);
          text-align: center.
        }
        .dropdown-guest p {
          margin: 0 0 var(--space-3);
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary).
        }
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          border: none;
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s.
        }
        .btn-primary {
          background: var(--color-primary);
          color: white.
        }
        .btn-primary:hover {
          background: var(--color-primary-dark).
        }
        .btn-block {
          width: 100%.
        }
        @media (max-width: 768px) {
          .menu-toggle {
            display: flex.
          }
          .page-title {
            display: none.
          }
          .search-form {
            max-width: 200px.
          }
        }
      `})]})}function Ce(){const r=m(i.value.toasts),e=o=>{i.value.removeToast(o)},n=o=>{switch(o){case"success":return"check_circle";case"error":return"error";case"warning":return"warning";default:return"info"}},t=o=>{switch(o){case"success":return"toast-success";case"error":return"toast-error";case"warning":return"toast-warning";default:return"toast-info"}};return a("div",{class:"toast-container",role:"region","aria-label":"Сповіщення","aria-live":"polite",children:[r.value.map(o=>a("div",{class:`toast ${t(o.type)}`,role:"alert",children:[a("div",{class:"toast-icon",children:a("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:a("use",{href:`/icons.svg#${n(o.type)}`})})}),a("div",{class:"toast-content",children:[a("div",{class:"toast-title",children:o.title}),o.message&&a("div",{class:"toast-message",children:o.message})]}),o.action&&a("button",{class:"toast-action",onClick:()=>{o.action.handler(),e(o.id)},children:o.action.label}),a("button",{class:"toast-close",onClick:()=>e(o.id),"aria-label":"Закрити",children:a("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:a("path",{d:"M18 6L6 18M6 6l12 12",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})})}),a("div",{class:"toast-progress",style:{animationDuration:`${o.duration||5e3}ms`}})]},o.id)),a("style",{jsx:!0,children:`
        .toast-container {
          position: fixed;
          bottom: var(--space-4);
          right: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          z-index: 1000;
          max-width: 400px;
          pointer-events: none;
        }
        .toast {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          pointer-events: auto;
          animation: toast-in 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        @keyframes toast-in {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        .toast-icon {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .toast-success .toast-icon { color: var(--color-success); }
        .toast-error .toast-icon { color: var(--color-error); }
        .toast-warning .toast-icon { color: var(--color-warning); }
        .toast-info .toast-icon { color: var(--color-primary); }
        .toast-content {
          flex: 1;
          min-width: 0;
        }
        .toast-title {
          font-weight: 500;
          font-size: var(--font-size-sm);
          color: var(--color-text-primary);
        }
        .toast-message {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin-top: var(--space-1);
        }
        .toast-action {
          flex-shrink: 0;
          padding: var(--space-1) var(--space-2);
          background: var(--color-primary);
          color: white;
          border: none;
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: 500;
          cursor: pointer;
        }
        .toast-action:hover {
          background: var(--color-primary-dark);
        }
        .toast-close {
          flex-shrink: 0;
          padding: var(--space-1);
          background: transparent;
          border: none;
          color: var(--color-text-tertiary);
          cursor: pointer;
          border-radius: var(--radius-md);
        }
        .toast-close:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .toast-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          background: var(--color-primary);
          animation: toast-progress linear forwards;
        }
        @keyframes toast-progress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `})]})}function Me({visible:r,onClose:e,label:n="Режим фокусу",shortcutLabel:t="Esc"}){return r?a("div",{class:"focus-indicator",role:"status","aria-live":"polite",children:[a("svg",{viewBox:"0 0 24 24",width:"20",height:"20","aria-hidden":"true",children:a("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 1.1-.9 2-2 2H8c0-2.21 1.79-4 4-4z",fill:"currentColor"})}),a("span",{children:n}),a("kbd",{children:t}),a("button",{class:"focus-close",onClick:e,"aria-label":"Вихід з режиму фокусу",children:a("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",children:a("path",{d:"M18 6L6 18M6 6l12 12",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round"})})}),a("style",{jsx:!0,children:`
        .focus-indicator {
          position: fixed;
          bottom: var(--space-4);
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--color-primary);
          color: white;
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 500;
          box-shadow: var(--shadow-lg);
          z-index: 1000;
          animation: focus-in 0.3s ease;
        }
        @keyframes focus-in {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        .focus-indicator kbd {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 28px;
          height: 20px;
          padding: 0 var(--space-2);
          background: rgba(255,255,255,0.2);
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: var(--font-size-xs);
          font-weight: 600;
        }
        .focus-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          border-radius: 50%;
          opacity: 0.8;
          transition: opacity 0.2s;
        }
        .focus-close:hover {
          opacity: 1;
          background: rgba(255,255,255,0.1);
        }
      `})]}):null}export{Me as F,ye as N,we as R,xe as S,ke as T,k as a,he as b,i as c,a as d,x as e,Ce as f,Y as g,be as i,me as p,v as r,A as u};

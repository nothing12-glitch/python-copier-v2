# python-copier v2 🐍

**Modern educational Python platform** — Learn Python interactively in the browser with Pyodide, Monaco Editor, and real-time collaboration.

[![Version](https://img.shields.io/badge/version-2.0.0--dev-blue)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)]()
[![Preact](https://img.shields.io/badge/Preact-10.x-673AB8?logo=preact)]()
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)]()
[![Pyodide](https://img.shields.io/badge/Pyodide-0.26-FF6B35?logo=python)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

---

## ✨ Features

### 🎓 Learning Content
- **Interactive Course** — 3 structured lessons with theory, examples, and exercises
- **Practice Tasks** — 42 exercises across 3 levels: Basics, Conditions & Loops, Strings & Collections
- **Daily Challenges** — New coding challenge every day with leaderboards
- **12 Mini-Games** — Learn through play (Snake, Tetris, 2048, etc.)

### 🛠 Developer Experience
- **Monaco Editor** — Full VS Code editing experience in browser (IntelliSense, themes, minimap)
- **Pyodide Runtime** — Real Python 3.12 in WebAssembly (NumPy, Pandas, Matplotlib, etc.)
- **Live Input** — Full `input()` support with streaming stdout/stderr
- **Turtle & Tkinter** — Graphics support via canvas backend

### 🌐 Platform
- **20 Languages** — Full i18n with compile-time extraction
- **PWA** — Installable, offline-first with Workbox
- **Real-time Collaboration** — Yjs + WebRTC for pair programming
- **Plugin System** — Capability-based extensions
- **Cloudflare Workers Backend** — Edge-deployed API with D1/KV/R2

### 📱 Mobile Ready
- **Capacitor** — iOS & Android apps from single codebase
- **Responsive Design** — Mobile-first with focus mode

---

## 🏗 Architecture

```
python-copier-v2/
├── apps/
│   ├── web/          # Frontend (Vite + Preact + TS)
│   └── api/          # Backend (Cloudflare Workers + Hono)
└── packages/
    ├── core/         # Kernel, router, store, events, i18n
    ├── ui/           # Shared UI components (MonacoEditor, LessonView, etc.)
    ├── pyodide-bridge/  # Pyodide Web Worker + Comlink
    └── i18n/         # Translation utilities
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Preact 10, TypeScript 5, Vite 5, Wouter |
| **State** | Preact Signals (fine-grained reactivity) |
| **Editor** | Monaco Editor (ESM build) |
| **Python** | Pyodide 0.26 in Web Worker (Comlink) |
| **Styling** | CSS Variables + CSS Modules, light/dark/auto |
| **i18n** | 20 languages, ICU MessageFormat, compile-time extraction |
| **Backend** | Cloudflare Workers, Hono, D1 (SQLite), KV, R2 |
| **Real-time** | Yjs, WebRTC, y-websocket |
| **Mobile** | Capacitor 6 |
| **Build** | Turborepo, pnpm workspaces |
| **Testing** | Vitest, Playwright |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 22+ (LTS)
- pnpm 9+

### Install

```bash
# Clone
git clone https://github.com/nothing12-glitch/python-copier-v2.git
cd python-copier-v2

# Install dependencies
pnpm install

# Build all packages
pnpm build
```

### Development

```bash
# Start all dev servers
pnpm dev

# Or individually:
pnpm dev --filter @python-copier/web    # Frontend at http://localhost:3000
pnpm dev --filter @python-copier/api    # API at http://localhost:8787
```

### Production Build

```bash
pnpm build
```

Output: `apps/web/dist/` (static assets for CDN/hosting)

---

## 📖 Project Structure

### Apps

#### `@python-copier/web` — Frontend
```
apps/web/
├── src/
│   ├── kernel/           # App kernel (boot, router, store, pyodide, i18n)
│   ├── features/         # Feature modules (lazy-loaded)
│   │   ├── home/         # Landing page
│   │   ├── playground/   # Free Python REPL
│   │   ├── course/       # Structured lessons
│   │   ├── tasks/        # Practice exercises (42 tasks)
│   │   ├── daily/        # Daily challenges
│   │   ├── modules/      # Community modules marketplace
│   │   ├── games/        # Educational games
│   │   ├── profile/      # User profile
│   │   ├── settings/     # App settings
│   │   ├── achievements/ # Gamification
│   │   ├── tools/        # Dev tools
│   │   └── help/         # Documentation
│   ├── shared/           # Shared components
│   ├── styles/           # Global CSS, themes
│   ├── App.tsx           # Root component
│   └── main.tsx          # Entry point
├── index.html
├── vite.config.ts
└── package.json
```

#### `@python-copier/api` — Backend
```
apps/api/
├── src/
│   ├── routes/           # API endpoints
│   │   ├── auth.ts       # GitHub OAuth, sessions
│   │   ├── user.ts       # Profile, stats
│   │   ├── save.ts       # Code snippets
│   │   ├── sync.ts       # Multi-device sync
│   │   ├── tasks.ts      # Task progress
│   │   ├── leaderboard.ts
│   │   ├── feedback.ts
│   │   ├── modules.ts    # Marketplace
│   │   └── collab.ts     # Yjs signaling
│   ├── middleware/       # Auth, rate-limit, errors
│   └── index.ts          # Hono app
├── wrangler.toml
└── package.json
```

### Packages

| Package | Purpose |
|---------|---------|
| `@python-copier/core` | Kernel, router (Wouter), store (Signals), EventBus, PluginRegistry, i18n |
| `@python-copier/ui` | MonacoEditor, LessonView, Sidebar, TopBar, ToastContainer, FocusModeIndicator |
| `@python-copier/pyodide-bridge` | PyodideManager (Web Worker), Comlink proxy, stdin/stdout streaming |
| `@python-copier/i18n` | useI18n hook, message compiler, locale data |

---

## 🎯 Features Deep Dive

### Kernel Architecture
The app uses a **microkernel** pattern:
- `KernelImpl` boots core services (i18n, auth, theme, router)
- Features register as `FeatureModule` with routes, guards, init logic
- Router uses **Wouter** (1.5KB) with lazy-loaded route components
- Global state via **Preact Signals** in `RootStore`

### Pyodide Integration
- Runs in **dedicated Web Worker** (non-blocking UI)
- **Comlink** for RPC between main thread and worker
- Streaming `stdout`/`stderr` via async iterators
- Live `input()` support with promise resolution
- Preload packages: `numpy`, `pandas`, `matplotlib`, `micropip`
- Turtle graphics via canvas backend
- Tkinter via custom canvas implementation

### Lesson System (`LessonView`)
- 3 tabs: **Theory** (Markdown), **Examples** (read-only Monaco), **Exercises** (editable Monaco)
- Exercise validation: run user code → compare stdout with expected output
- Show/hide solution, reset, next/prev navigation
- Progress tracking per lesson & exercise

### Internationalization
```typescript
// Usage
const { t, locale, setLocale } = useI18n();
t('Привіт, {name}!', { name: 'Світ' }); // ICU MessageFormat
```
- 20 locales: `uk, en, de, fr, es, pt, pl, cs, zh, ja, ko, hi, ar, tr, it, nl, sv, no, fi, da`
- Compile-time extraction via `pnpm i18n:extract`
- Per-feature message catalogs + shared common messages

---

## 🛣 Roadmap

### Phase 1 ✅ — Foundation (Current)
- [x] Monorepo setup (Turborepo + pnpm)
- [x] Kernel, router, store, event bus
- [x] Pyodide Web Worker + Monaco Editor
- [x] Course feature (3 lessons)
- [x] Tasks feature (42 exercises)
- [x] i18n (20 languages)
- [x] PWA + CSS theming

### Phase 2 🚧 — Platform Features
- [ ] Daily challenges + leaderboards
- [ ] Modules marketplace (search, install, rate)
- [ ] Games hub (12 games)
- [ ] Turtle/Tkinter graphics
- [ ] Real-time collaboration (Yjs)
- [ ] Plugin system (capability-based)

### Phase 3 📱 — Mobile & Polish
- [ ] Capacitor iOS/Android apps
- [ ] Offline sync (Background Sync API)
- [ ] Push notifications
- [ ] Performance optimization
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Documentation site

---

## 🤝 Contributing

```bash
# 1. Fork & clone
git clone https://github.com/your-username/python-copier-v2.git

# 2. Create feature branch
git checkout -b feat/amazing-feature

# 3. Make changes
# - Follow existing patterns
# - Add tests for new features
# - Update i18n keys if adding UI text

# 4. Run checks
pnpm lint      # ESLint + Prettier
pnpm typecheck # TypeScript
pnpm test      # Vitest + Playwright

# 5. Submit PR
```

### Code Style
- **TypeScript strict mode** — no `any`, explicit types
- **Functional components** — hooks over classes
- **Signals for state** — `useSignal`, `useComputed`
- **CSS Modules** — scoped styles, CSS variables for theming
- **Conventional commits** — `feat:`, `fix:`, `docs:`, `refactor:`

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Pyodide Team** — Python in the browser
- **Monaco Editor** — VS Code editing experience
- **Preact Team** — Tiny 3KB alternative to React
- **Cloudflare** — Edge computing platform
- **Yjs** — CRDT for real-time collab

---

## 🔗 Links

- **Original v1**: https://github.com/nothing12-glitch/python-copier
- **Live Demo**: (coming soon)
- **Discord**: (coming soon)

---

**Made with ❤️ for Python learners everywhere**
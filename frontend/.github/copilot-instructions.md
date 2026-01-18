# Copilot instructions for this repo

Purpose
- Help AI coding agents be immediately productive in this React + Vite frontend.

Big picture
- This is a minimal React 19 + Vite app (dev server via `vite`). The SPA root is `index.html` which mounts `src/main.jsx`.
- Routing is centralized in `src/routes/AppRoutes.jsx` (incomplete scaffold). The app component is `src/App.jsx`.
- Build/dev flow is driven by `package.json` npm scripts (see `dev`, `build`, `preview`).

Key files to inspect first
- `package.json` — project scripts and core deps (react@19, react-dom, react-router-dom).
- `index.html` — app entry and `<div id="root">` target.
- `src/main.jsx` — `createRoot(...).render(...)` bootstraps the app.
- `src/routes/AppRoutes.jsx` — central router file; follow existing pattern using `BrowserRouter` / `Routes` / `Route`.
- `vite.config.js` — Vite + `@vitejs/plugin-react` is used.
- `eslint.config.js` — linting rules; note the `no-unused-vars` exception: `varsIgnorePattern: '^[A-Z_]'`.

Dev / CI commands (explicit)
- Start dev server: `npm run dev` (Vite, HMR).
- Build production: `npm run build`.
- Preview build: `npm run preview`.
- Lint locally: `npm run lint` (ESLint targets `**/*.{js,jsx}`).

Project-specific conventions & patterns
- React 19 + `createRoot` pattern: `src/main.jsx` uses `createRoot(document.getElementById('root')).render(<App />)` — follow this mount point when adding alternate entry points.
- Routing: the repository keeps routes in `src/routes/` and expects a single router component (`AppRoutes`) that provides `Routes`/`Route` definitions. Use `BrowserRouter as Router` like the existing scaffold.
- ESLint allowing unused names starting with uppercase or underscore: this is intentional for patterns where exported constants/components may be referenced elsewhere or temporarily unused — avoid changing this rule without CI validation.
- No test framework is present — do not add test runners without agreement.

Integration points & external deps
- `react-router-dom` is a key dependency (v7.x). Use its v7 API (Routes/Route) rather than older v6/v5 idioms.
- Vite dev server default port and behavior apply; rely on `vite` CLI options in `package.json` scripts.

Examples from code
- Router scaffold: see `src/routes/AppRoutes.jsx` for `BrowserRouter as Router` usage and add routes there.
- Bootstrapping: `src/main.jsx` shows the root mount and should remain the single render entry.
- ESLint rule: `eslint.config.js` contains `rules: { 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }] }` — follow naming to avoid lint noise.

What an AI agent should do first on modifications
1. Run `npm run dev` locally to verify live behavior for UI changes.
2. Lint modified files with `npm run lint` before proposing PR content.
3. When adding routes, update `src/routes/AppRoutes.jsx` and ensure `App.jsx` imports or composes the router as intended.

PR / commit guidance
- Keep changes minimal and focused to the feature/bug.
- Run `npm run lint` and `npm run build` locally before opening a PR.
- If adding major tooling (tests, CI), document the rationale in the PR and get reviewer sign-off.

If you need clarification
- Ask where new routes should appear (top-level `AppRoutes` vs local nested routers).
- Ask whether adding tests or new devDeps is allowed before changing `package.json`.

End of file

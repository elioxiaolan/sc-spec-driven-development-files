# Phase 1: Hello Clinic — Plan

Do the groups in order. Each one leaves the project in a working state. Scope and decisions are in [requirements.md](requirements.md).

## 1. Tooling and dependencies

1. Install `hono` and `@hono/node-server`.
2. Install `tsx`, `vitest`, and `@types/node` as development dependencies.
3. In `package.json`, set `"type": "module"` and `"engines": { "node": ">=22" }`.
4. Update `tsconfig.json` with the module, target, and JSX settings from the requirements, and include both `src` and `tests`.
5. Add `tsconfig.build.json`, which extends it and includes only `src`, so tests stay out of `dist/`.
6. Add a `typecheck` script (`tsc --noEmit`) and change `build` to `tsc -p tsconfig.build.json`.
7. Add `/dist` to `.gitignore`.

**Check:** `npm run typecheck` and `npm run build` pass with the existing code.

## 2. Hono app

1. Create `src/app.tsx`, which creates and exports the Hono app.
2. Add a `/` route that returns the plain text `AgentClinic` as a placeholder.

**Check:** `npm run typecheck` passes.

## 3. Minimal home page

1. Create `src/views/home.tsx`, a `Home` component that renders the complete HTML document: `lang`, character set, viewport, and title.
2. In its body, add a `<main>` containing the `<h1>` and the tagline from the requirements. Add no other content yet; group 6 adds the layout and CSS.
3. In `src/app.tsx`, replace the placeholder with the `Home` page. Add the doctype explicitly, because Hono JSX does not.

**Check:** `npm run typecheck` and `npm run build` pass.

## 4. Server and development script

1. Replace the contents of `src/index.ts` with code that starts the app using `@hono/node-server` and logs its URL.
2. Add a `dev` script: `tsx watch src/index.ts`.

**Check:** `npm run dev` serves the page at `http://localhost:3000`.

## 5. Route test and final checks

1. Add a `test` script: `vitest run`.
2. Create `tests/home.test.ts`, which requests `/` through `app.request()` and checks the status, content type, doctype, title, heading, and tagline.
3. Add install, development, and test commands to `README.md`.
4. Add `@types/node` to `specs/tech-stack.md`, and correct anything else there that no longer matches.
5. Work through [validation.md](validation.md), then tick phase 1 in `specs/roadmap.md`.

## 6. Main layout and stylesheet

1. Create `public/styles.css` with the base styles, using custom properties for colors.
2. In `src/app.tsx`, import `serveStatic` from `@hono/node-server/serve-static` and serve `public/styles.css` at `/styles.css`.
3. Create three subcomponents in `src/views/`, each in its own file: `header.tsx` (site name), `main.tsx` (wraps the page content), and `footer.tsx` (short note).
4. Create `src/views/layout.tsx`, a `Layout` component that renders the HTML document, links to `/styles.css`, and places `Header`, `Main`, and `Footer` in the body.
5. Change `Home` to render only its heading and tagline inside `Layout`.
6. Extend `tests/home.test.ts` to check the header, main, footer, and stylesheet link, and that `/styles.css` is served as CSS.

**Check:** `npm run typecheck`, `npm test`, and `npm run build` pass, and the styled page appears in the browser.

## 7. Validation with Vitest

1. Add a `validate` script that runs `typecheck`, then `test`, and list it in `README.md`.
2. Split `tests/home.test.ts` into small named tests that match the automated checks in [validation.md](validation.md).
3. Add tests for the language, character set, viewport, and single heading, replacing the manual check of the page source.
4. Create `tests/layout.test.tsx`, which renders `Header`, `Main`, `Footer`, and `Layout` directly, so later pages can rely on them.

**Check:** `npm run validate` and `npm run build` pass.

## 8. Responsive design

1. In `public/styles.css`, make the base styles suit phones, with custom properties for the page gutter, main spacing, and heading size.
2. Add `min-width` media queries at `40rem` and `64rem` that change those properties.
3. Let long words wrap so they cannot cause horizontal scrolling.
4. Extend `tests/home.test.ts` to check the exact viewport settings and that the stylesheet has both breakpoints.

**Check:** `npm run validate` and `npm run build` pass, and the page fits at 320px, 768px, and 1280px wide. Then work through [validation.md](validation.md) again.

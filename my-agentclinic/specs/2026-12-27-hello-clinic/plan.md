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
2. In its body, add a `<main>` containing the `<h1>` and the tagline from the requirements. Add no CSS, links, or other content.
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

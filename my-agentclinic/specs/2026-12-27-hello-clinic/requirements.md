# Phase 1: Hello Clinic — Requirements

## Goal

Hono serves a home page at `/`, with a development script and one route test. See phase 1 in the [roadmap](../roadmap.md).

## Context

The project is currently a TypeScript scaffold: `src/index.ts` logs a message, and TypeScript is the only dependency. This phase makes it a running web app and sets up the tooling that later phases use.

It follows the [mission](../mission.md) principles "Readable over clever" and "Always demoable", and the choices in the [tech stack](../tech-stack.md).

## In scope

- `GET /` returns status 200 and a complete HTML page containing:
  - a doctype, `lang="en"`, character set, and viewport meta tag
  - the title `AgentClinic`
  - a `<main>` element holding the heading and tagline
  - one `<h1>` reading `AgentClinic`
  - the tagline: "Relief for AI agents from their humans."
- `npm run dev` starts the server and restarts it when source files change.
- `npm test` runs one route test, for `/`.
- `npm run typecheck` checks both `src/` and `tests/`.
- `npm run build` still compiles `src/` to `dist/`.

## Out of scope

| Item | Where it belongs |
| --- | --- |
| Header, navigation, footer, and CSS | Phase 2 |
| Database | Phase 3 |
| Custom 404 page | Phase 5 |
| Final home page copy and visuals | Phase 18 |
| Production start script and deployment | Not planned |

## Decisions

Agreed with the user:

- **Page content:** heading and tagline only, with no CSS or links.
- **Work split:** five small task groups, with the minimal home page as its own group.
- **Merge check:** automated checks plus a manual browser check.

Technical defaults chosen while writing this spec:

- **Separate app and server.** `src/app.tsx` exports the Hono app; `src/index.ts` starts it. Tests can then call `app.request()` without opening a port.
- **Route in `app.tsx`, page in `src/views/home.tsx`.** One route does not need a `routes/` file yet. That folder starts with the first feature.
- **Hono JSX.** TypeScript uses `jsx: "react-jsx"` with `jsxImportSource: "hono/jsx"`.
- **ES modules.** Set `"type": "module"`, `module: "NodeNext"`, and `target: "ES2022"`, replacing the older CommonJS and ES2016 settings. Relative imports therefore end in `.js`.
- **Port 3000,** which the `PORT` environment variable can override.
- **Only the dependencies this phase needs.** `better-sqlite3` waits for phase 3.

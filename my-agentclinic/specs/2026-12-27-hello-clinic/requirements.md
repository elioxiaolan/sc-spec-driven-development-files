# Phase 1: Hello Clinic — Requirements

## Goal

Hono serves a home page at `/`, with a development script and route tests. See phase 1 in the [roadmap](../roadmap.md).

## Context

The project is currently a TypeScript scaffold: `src/index.ts` logs a message, and TypeScript is the only dependency. This phase makes it a running web app and sets up the tooling that later phases use.

It follows the [mission](../mission.md) principles "Readable over clever" and "Always demoable", and the choices in the [tech stack](../tech-stack.md).

## In scope

- `GET /` returns status 200 and a complete HTML page containing:
  - a doctype, `lang="en"`, character set, and viewport meta tag
  - the title `AgentClinic`
  - a link to the stylesheet at `/styles.css`
  - a `<header>` with the site name, a `<main>` holding the heading and tagline, and a `<footer>` with a short note
  - one `<h1>` reading `AgentClinic`
  - the tagline: "Relief for AI agents from their humans."
- `GET /styles.css` returns the base stylesheet from `public/styles.css`.
- The page follows the [responsive design rules](../tech-stack.md#responsive-design): it is usable from 320px wide up, without horizontal scrolling, and its spacing and heading size adapt at the `40rem` and `64rem` breakpoints.
- `npm run dev` starts the server and restarts it when source files change.
- `npm test` runs the route tests, for `/` and `/styles.css`, and the layout component tests.
- `npm run typecheck` checks both `src/` and `tests/`.
- `npm run validate` runs type checking, then the tests.
- `npm run build` still compiles `src/` to `dist/`.

## Out of scope

| Item | Where it belongs |
| --- | --- |
| Navigation | Phase 2 |
| Database | Phase 3 |
| Custom 404 page | Phase 5 |
| Final home page copy and visuals | Phase 18 |
| Production start script and deployment | Not planned |

## Decisions

Agreed with the user:

- **Page content:** heading and tagline, inside a shared layout with a header, main, and footer. The layout and base CSS were moved here from phase 2.
- **Responsive design:** required for the whole product, starting with this page.
- **Work split:** eight small task groups, with the minimal home page, the main layout, validation, and responsive design as their own groups.
- **Merge check:** `npm run validate` and the build, plus a manual browser check for what tests cannot show.

Technical defaults chosen while writing this spec:

- **Separate app and server.** `src/app.tsx` exports the Hono app; `src/index.ts` starts it. Tests can then call `app.request()` without opening a port.
- **Route in `app.tsx`, page in `src/views/home.tsx`.** One route does not need a `routes/` file yet. That folder starts with the first feature.
- **One layout, three subcomponents, each in its own file.** `Layout` (`src/views/layout.tsx`) owns the HTML document and uses `Header` (`header.tsx`), `Main` (`main.tsx`), and `Footer` (`footer.tsx`) from the same folder. Pages supply only their content.
- **Plain CSS file.** Node.js cannot import CSS, so the app imports Hono's `serveStatic` to serve the file, and the layout links to it.
- **Breakpoints change custom properties.** Media queries set new values for spacing and heading size in one place, so component rules are not repeated.
- **Hono JSX.** TypeScript uses `jsx: "react-jsx"` with `jsxImportSource: "hono/jsx"`.
- **ES modules.** Set `"type": "module"`, `module: "NodeNext"`, and `target: "ES2022"`, replacing the older CommonJS and ES2016 settings. Relative imports therefore end in `.js`.
- **Port 3000,** which the `PORT` environment variable can override.
- **Only the dependencies this phase needs.** `better-sqlite3` waits for phase 3.

# Tech Stack

This describes the stack already in use. Build on it; adding or replacing a dependency needs a reason recorded in the feature's spec.

## Current stack

| Area | Choice |
| --- | --- |
| Language | TypeScript 5, strict mode |
| Runtime | Node.js 24 by default; 22.12+ in the 22 series also supported (see below) |
| Web framework | Hono 4 on `@hono/node-server` |
| Rendering | Server-side HTML with Hono JSX; no client-side framework |
| Database | SQLite through `better-sqlite3` |
| Styling | Pico CSS 2 (classless), with overrides in `static/style.css` |
| Tests | Vitest 4 |
| Development | `tsx` for running and watching |

**Node version:** the locked version of Vite, which Vitest uses, requires Node 20.19+ or 22.12+. We support `^22.12.0 || ^24.0.0`, declared in `package.json`. `.nvmrc` sets the default to 24, and `.npmrc` makes installation fail on any other version.

## Conventions

- **App:** `createApp(db)` in `src/app.tsx` takes the database as an argument, so tests can supply their own.
- **Routes:** one router factory per feature in `src/routes/`, with SQL in prepared statements.
- **Views:** typed components in `src/components/` and `src/pages/`, wrapped in `Layout`.
- **Schema:** numbered SQL files in `src/db/migrations/`. Never edit an applied migration; add a new one.
- **Seed data:** fixed IDs and `INSERT OR IGNORE`, because seeding runs on every start.
- **Forms:** plain HTML posts, validated on the server. Errors re-render the form with the submitted values; success redirects.
- **Output:** rely on Hono JSX escaping. Do not insert raw HTML from users.

## Definition of done

- `npm run typecheck` and `npm test` pass.
- New routes have tests for success, invalid input, and not found, where each applies.
- Pages work at mobile and desktop widths in current browsers.

## Access and deployment

The app has no authentication. Anyone who can reach it can open `/dashboard`.

**Run it locally only. Do not deploy it publicly until staff pages are protected.** Adding authentication is not on the current roadmap.

## Gaps we will close

Each has a phase in [roadmap.md](roadmap.md).

| Gap | Today |
| --- | --- |
| CI | No automated checks on pull requests |
| Lint and format | No tool configured |
| Styling source | Pico CSS loads from the jsDelivr CDN |
| Production build | `tsc` succeeds, but `node dist/index.js` fails: the output is ES modules without `"type": "module"`, and the SQL migrations are not copied to `dist` |

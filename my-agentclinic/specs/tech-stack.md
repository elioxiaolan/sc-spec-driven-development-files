# Tech Stack

## Core choices

| Area | Choice | Why |
| --- | --- | --- |
| Language | TypeScript, strict mode | Requested by engineering; already configured |
| Runtime | Node.js 22 or later | Current development environment |
| Node types | `@types/node` 22 | Type definitions matching the oldest supported Node.js version |
| Web framework | Hono 4 with `@hono/node-server` | Small, TypeScript-first, few concepts to learn |
| Pages | Hono server-side JSX | Type-checked pages with no separate frontend build |
| Styling | Plain CSS with custom properties | Attractive in modern browsers without extra tooling |
| Database | SQLite through `better-sqlite3` 12 | One local file, no server to run |
| Database types | `@types/better-sqlite3` 7.6 | Type definitions, which the library does not include |
| Tests | Vitest 4 with Vite 6 | TypeScript support with little setup |
| Development server | `tsx watch` | Runs TypeScript directly and restarts on change |

Hono is less widely used than Express or Next.js. We accept that trade-off against Mary's request for a popular stack because its small size suits very small phases.

Hono 5, Vitest 5, and Vite 7 or later need Node.js 22.12 or newer. We stay on the versions above so that any Node.js 22 release works. Vite is listed as a direct dependency only to hold it at version 6.

`better-sqlite3` stays on version 12 because 13.2.0 crashes on Node.js 22.6.0.

## Conventions

- Render on the server. Use links and HTML forms; add client JavaScript only when a phase's spec calls for it.
- Write SQL directly, with bound parameters. No ORM.
- Keep schema changes in numbered SQL migration files.
- Keep database access separate from routes and page components.
- Validate form input on the server.
- Use semantic HTML and labelled form fields.
- Follow the responsive design rules below on every page.
- Support current versions of Chrome, Edge, Firefox, and Safari.

## Responsive design

- Write mobile-first CSS: base styles suit phones, and `min-width` media queries add to them.
- Use two breakpoints: `40rem` (640px) for tablets and `64rem` (1024px) for desktops. Add another only when a phase's spec explains why.
- Support widths from 320px up, with no horizontal page scrolling.
- Use relative units and flexible layouts (flexbox or grid), not fixed widths.
- Show the same content and features at every size.
- Let wide content, such as tables, stack or scroll inside its own container.
- Make buttons, form fields, and navigation links at least 44px tall.

## Layout

```text
src/
  index.ts        starts the server
  app.tsx         creates the Hono app for a database and mounts routes
  clinic-time.ts  reads and formats appointment times
  routes/         one file per feature
  views/          layout and page components
  db/             connection, queries, migrations, seed data
data/             local database file, created at startup and not committed
public/           CSS and images
tests/            Vitest tests
```

## Quality checks

Use Vitest tests to validate every phase. Cover each automated check in a phase's `validation.md` with a test in `tests/` where practical, and keep manual checks for what a test cannot show, such as appearance.

- `npm test` runs the Vitest tests once.
- `npm run validate` runs type checking, then the tests. It must pass before a phase is merged.

Check every new or changed page in a browser at 320px, 768px, and 1280px wide. Vitest does not render CSS, so this is a manual check in each phase's `validation.md`.

Test routes through Hono's `app.request()`, using a temporary or in-memory database.

## Adding dependencies

Add a dependency only when a phase needs it, and record it here in the same change.

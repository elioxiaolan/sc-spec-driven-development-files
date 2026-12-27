# Phase 2: Agents and Ailments — Requirements

## Goal

Visitors can browse the clinic's agents and ailments, read from a SQLite database. See phase 2 in the [roadmap](../roadmap.md).

## Context

Phase 1 left one page at `/`, a shared layout without navigation, and no database. This phase adds the first real content and the database patterns that every later feature follows, so those patterns should stay small and easy to copy.

It follows the [mission](../mission.md) principles, especially "Readable over clever" and "Playful copy, serious code", and the conventions in the [tech stack](../tech-stack.md).

## In scope

### Pages

| Route | Result |
| --- | --- |
| `GET /agents` | All agents, ordered by name, ignoring case. Each shows its name and role, and the name links to its page. |
| `GET /agents/:id` | One agent's name, role, and bio, with a link back to the list. |
| `GET /ailments` | All ailments, ordered by name, ignoring case. Each shows its name and description. |
| Any unknown agent or path | A friendly page with status 404 and links to `/` and `/agents`. |

- Every page uses the shared layout, has exactly one `<h1>`, and has its own title, such as `Agents | AgentClinic`. The home page title stays `AgentClinic`.
- Every page follows the [responsive design rules](../tech-stack.md#responsive-design).

### Navigation

- The shared header has a `<nav>` with links to Home, Agents, and Ailments.
- The link to the current page has `aria-current="page"` and is visibly different by more than color.
- All links are visible at every width, wrapping when space is short, and are at least 44px tall. Agent links in the list and the link back to it are too.

### Database

- SQLite opens when the server starts, runs any new migrations, and adds the seed data.
- The first migration, `001_create_agents_and_ailments.sql`, creates two tables:

| Table | Columns |
| --- | --- |
| `agents` | `id` integer primary key; `name`, `role`, and `bio` required text |
| `ailments` | `id` integer primary key; `name` required, unique text; `description` required text |

### Seed data

At least five agents and five ailments, all fictional and playful. The ailments include the three from the mission: context overload, prompt whiplash, and "one last small change" fatigue.

## Out of scope

| Item | Where it belongs |
| --- | --- |
| Adding agents and form validation | Phase 3 |
| Linking ailments to agents | Phase 4 |
| Adding ailments | Phase 5 |
| Final home page copy and visuals | Phase 14 |
| Full keyboard, contrast, and browser review | Phase 15 |
| Ailment detail pages, search, filters, and paging | Not planned |

## Decisions

Agreed with the user:

- **Work order:** the database first, then one page at a time, then navigation once all its links work.
- **Fields:** a name, role, and short bio for agents; a name and description for ailments.
- **Merge check:** tests for migrations, seed data, queries, and every route, plus a manual browser check at three widths.

Technical defaults chosen while writing this spec:

- **`better-sqlite3` 12, not 13.** Version 13.2.0 crashes with a segmentation fault on Node.js 22.6.0, the current development version. Version 12.11.1 works there. Its types come from `@types/better-sqlite3` 7.6.
- **The app receives its database.** `src/app.tsx` exports `createApp(db)` in place of `app`. The server passes the real database, and each test passes its own in-memory one.
- **One local file.** The server uses `data/agentclinic.db`, creates the folder if needed, and Git ignores it. Deleting the file resets the data.
- **Simple migration runner.** It applies the `.sql` files in `src/db/migrations/` in name order, each in a transaction, and records applied names in a `migrations` table.
- **Paths start at the project root,** as `public/styles.css` already does. TypeScript does not copy `.sql` files to `dist/`, so the migrations are read from `src/`.
- **Seed only empty tables.** Restarting does not duplicate rows or overwrite changes. Seeding runs in one transaction, so a failed attempt can be repeated. Seed data stays separate from migrations.
- **Numeric agent URLs.** Agents use their `id`, as in `/agents/1`. The route only matches digits, so other values reach the 404 page without extra code.
- **One 404 page** for unknown agents and unknown paths.
- **No client JavaScript.** Three links fit without a menu button.

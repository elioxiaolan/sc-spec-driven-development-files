# Phase 2: Agents and Ailments — Plan

Do the groups in order. Each one leaves the project in a working state. Scope and decisions are in [requirements.md](requirements.md). Run `npm run validate` at the end of every group.

## 1. Database and migrations

1. Install `better-sqlite3@12`, and `@types/better-sqlite3@7.6` as a development dependency. Record both in `specs/tech-stack.md`, with the reason for staying on version 12.
2. Add `/data` to `.gitignore`.
3. Create `src/db/migrations/001_create_agents_and_ailments.sql`.
4. Create `src/db/migrate.ts`, which applies new migration files in order.
5. Create `src/db/connection.ts`, with an `openDatabase(path)` function that opens the database, turns on foreign keys, and runs the migrations.
6. Create `tests/database.test.ts` to check the tables, and that running the migrations twice is safe.

**Check:** the tests pass with an in-memory database.

## 2. Seed data and queries

1. Create `src/db/seed.ts`, which adds the sample agents and ailments to empty tables.
2. Create `src/db/agents.ts` with an `Agent` type, `listAgents`, and `findAgent`.
3. Create `src/db/ailments.ts` with an `Ailment` type and `listAilments`.
4. Test the seed data and each query, including an agent that does not exist.

**Check:** seeding twice leaves the same number of rows.

## 3. Connect the app to the database

1. Change `src/app.tsx` to export `createApp(db)`, and update `tests/home.test.ts` to match.
2. In `src/index.ts`, open `data/agentclinic.db`, seed it, and pass it to `createApp`.
3. Add a small test helper that returns an app with a new, seeded in-memory database.

**Check:** `npm run dev` creates the database file, and the home page still works.

## 4. Agent list

1. Let `Layout` accept an optional page title.
2. Create `src/views/agent-list.tsx` and `src/routes/agents.tsx`, and mount the route at `/agents`. Share the doctype code with the home page.
3. Add list styles to `public/styles.css`, for reuse by the ailment list.
4. Create `tests/agents.test.ts`.

**Check:** `/agents` shows every seeded agent.

## 5. Agent detail and 404 page

1. Create `src/views/agent-detail.tsx`, and add the `/agents/:id` route for numeric IDs.
2. Create `src/views/not-found.tsx`, and use it as the app's not-found handler. The agent route uses the same handler when no agent matches.
3. Test a known agent, an unknown ID, a non-numeric ID, and an unknown path.

**Check:** each name in the list opens the right agent, and `/agents/9999` shows the 404 page.

## 6. Ailment list

1. Create `src/views/ailment-list.tsx` and `src/routes/ailments.tsx`, and mount the route at `/ailments`.
2. Create `tests/ailments.test.ts`.

**Check:** `/ailments` shows every seeded ailment.

## 7. Navigation

1. Add the `<nav>` to `Header`, and pass it the current path through `Layout`.
2. Add mobile-first navigation styles, including the current page and keyboard focus.
3. Extend `tests/layout.test.tsx` to check the links and `aria-current`.

**Check:** the three links work from every page, and the header fits at 320px wide.

## 8. Final checks

1. Add the database file, and how to reset it, to `README.md`.
2. Correct anything in `specs/tech-stack.md` that no longer matches the code.
3. Work through [validation.md](validation.md), then tick phase 2 in `specs/roadmap.md`.

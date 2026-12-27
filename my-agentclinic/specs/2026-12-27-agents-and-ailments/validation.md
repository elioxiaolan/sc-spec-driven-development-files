# Phase 2: Agents and Ailments — Validation

The branch can be merged when every item below is checked.

## Automated checks

Start from a clean install with `npm ci`.

- [x] `npm run validate` passes. It runs type checking, then the Vitest tests.
- [x] `npm run build` passes, and `dist/` contains no test files.
- [x] The tests use in-memory databases only, and do not create or change `data/agentclinic.db`.

The tests in `tests/database.test.ts` must confirm that:

- a new database gets the `agents` and `ailments` tables
- running the migrations again changes nothing
- seeding adds at least five agents and five ailments, including the three from the mission
- seeding again adds no rows and keeps edits
- seeding works after a failed attempt
- lists are ordered by name, ignoring case
- finding an unknown agent returns nothing

The route tests must confirm that:

- `GET /agents` returns status 200 and shows every seeded agent's name with its role, and a link to each agent's page
- `GET /agents/:id` returns status 200 and shows that agent's name, role, and bio
- `GET /ailments` returns status 200 and shows every seeded ailment's name with its description
- `/agents/9999`, `/agents/abc`, and `/nowhere` return status 404 with the friendly HTML page
- the home page and both lists mark themselves as current in the navigation, and the 404 page marks nothing
- each page starts with the doctype, and has its own title and exactly one `<h1>`

The tests in `tests/layout.test.tsx` must confirm that:

- the header links to `/`, `/agents`, and `/ailments`
- only the current page's link has `aria-current="page"`

To prove the tests can fail, temporarily remove `role` from the agent list, see a test fail, then restore it.

- [x] A test fails when the role is missing.

## Browser check

These are manual because the tests cannot show them.

- [ ] With no `data/` folder, `npm run dev` starts without errors and creates `data/agentclinic.db`.
- [ ] After a restart, the lists show the same entries with no duplicates.
- [ ] Starting at the home page, a visitor can reach the agent list, an agent, and the ailment list using only links.
- [ ] The current page is clearly marked in the navigation.
- [ ] The 404 page is styled, and its links work.
- [ ] The browser console shows no errors from the page. A missing `favicon.ico` and the expected 404 responses are acceptable.

Check each page at each width. All content must be visible and readable, with no horizontal scrolling and navigation links at least 44px tall.

| Page | 320px | 768px | 1280px |
| --- | --- | --- | --- |
| `/` | [ ] | [ ] | [ ] |
| `/agents` | [ ] | [ ] | [ ] |
| `/agents/1` | [ ] | [ ] | [ ] |
| `/ailments` | [ ] | [ ] | [ ] |
| `/agents/9999` | [ ] | [ ] | [ ] |

## Review

- [x] The change contains nothing listed as out of scope in [requirements.md](requirements.md).
- [x] SQL appears only in `src/db/`, and every value is passed as a bound parameter.
- [x] `README.md` commands work as written.
- [x] `specs/tech-stack.md` matches the installed dependencies and the code.
- [ ] Phase 2 is ticked in `specs/roadmap.md`.
- [ ] `CHANGELOG.md` is up to date.
- [x] `node_modules/`, `dist/`, and `data/` are not committed.

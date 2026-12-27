# Phase 1: Hello Clinic — Validation

The branch can be merged when every item below is checked.

## Automated checks

Start from a clean install with `npm ci`.

- [x] `npm run validate` passes. It runs type checking, then the Vitest tests.
- [x] `npm run build` passes, and `dist/` contains no test files.

The tests in `tests/home.test.ts` must confirm that `GET /`:

- returns status 200 with an HTML content type
- starts with `<!DOCTYPE html>`
- sets `lang="en"`, a character set, a viewport that follows the device width, and the `AgentClinic` title
- has exactly one `<h1>`, reading `AgentClinic`, inside `<main>` with the tagline
- places the header, main, and footer in that order
- links to `/styles.css`

They must also confirm that `GET /styles.css` returns status 200 with a CSS content type and contains the `40rem` and `64rem` breakpoints.

The tests in `tests/layout.test.tsx` must confirm that:

- `Header` shows the site name and adds no `<h1>`
- `Main` wraps its children
- `Footer` says that the clinic is fictional
- `Layout` puts all page content inside `<main>` and uses each subcomponent once

To prove the tests can fail, temporarily change the heading, see a test fail, then restore it.

- [x] A test fails when the heading is wrong.

## Browser check

These are manual because the tests cannot show them.

- [ ] `npm run dev` starts without errors and logs its URL.
- [ ] `http://localhost:3000` shows the heading and tagline, and the tab title is `AgentClinic`.
- [ ] The page is styled, with a header above the content and a footer below it. It has no navigation or other content.
- [ ] At 320px, 768px, and 1280px wide, all content is visible and readable with no horizontal scrolling. Spacing and heading size grow with the width.
- [ ] After editing `public/styles.css` and saving, a manual refresh shows the change. Restore it afterwards.
- [ ] The browser console shows no errors from the page. A missing `favicon.ico` is acceptable.
- [ ] After editing the tagline and saving, the server restarts and a manual refresh shows the change. Restore the tagline afterwards.

## Review

- [x] The change contains nothing listed as out of scope in [requirements.md](requirements.md).
- [x] `Header`, `Main`, and `Footer` are each in their own file in `src/views/`, and `layout.tsx` imports them.
- [x] `README.md` commands work as written.
- [x] `specs/tech-stack.md` matches the installed dependencies.
- [x] Phase 1 is ticked in `specs/roadmap.md`.
- [x] `node_modules/` and `dist/` are not committed.

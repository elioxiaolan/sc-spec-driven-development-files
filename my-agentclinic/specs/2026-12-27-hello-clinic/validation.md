# Phase 1: Hello Clinic — Validation

The branch can be merged when every item below is checked.

## Automated checks

Start from a clean install with `npm ci`.

- [x] `npm run typecheck` passes.
- [x] `npm test` passes, including the route tests for `/` and `/styles.css`.
- [x] `npm run build` passes, and `dist/` contains no test files.

The route test must confirm that `GET /`:

- returns status 200 with an HTML content type
- starts with `<!DOCTYPE html>`
- contains the `AgentClinic` title, the `AgentClinic` heading, and the tagline
- contains a header, main, and footer, and a link to `/styles.css`

A second test must confirm that `GET /styles.css` returns status 200 with a CSS content type.

To prove the test can fail, temporarily change the heading, see the test fail, then restore it.

- [x] The test fails when the heading is wrong.

## Browser check

- [ ] `npm run dev` starts without errors and logs its URL.
- [ ] `http://localhost:3000` shows the heading and tagline, and the tab title is `AgentClinic`.
- [ ] The page source has `lang="en"`, a character set, a viewport meta tag, and one `<h1>` inside `<main>`.
- [ ] The page is styled, with a header above the content and a footer below it. It has no navigation or other content.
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

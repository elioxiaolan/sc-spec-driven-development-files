# Phase 1: Hello Clinic — Validation

The branch can be merged when every item below is checked.

## Automated checks

Start from a clean install with `npm ci`.

- [ ] `npm run typecheck` passes.
- [ ] `npm test` passes, including the route test for `/`.
- [ ] `npm run build` passes, and `dist/` contains no test files.

The route test must confirm that `GET /`:

- returns status 200 with an HTML content type
- starts with `<!DOCTYPE html>`
- contains the `AgentClinic` title, the `AgentClinic` heading, and the tagline

To prove the test can fail, temporarily change the heading, see the test fail, then restore it.

- [ ] The test fails when the heading is wrong.

## Browser check

- [ ] `npm run dev` starts without errors and logs its URL.
- [ ] `http://localhost:3000` shows the heading and tagline, and the tab title is `AgentClinic`.
- [ ] The page source has `lang="en"`, a character set, a viewport meta tag, and one `<h1>` inside `<main>`.
- [ ] The page has no CSS, links, or other content.
- [ ] The browser console shows no errors from the page. A missing `favicon.ico` is acceptable.
- [ ] After editing the tagline and saving, the server restarts and a manual refresh shows the change. Restore the tagline afterwards.

## Review

- [ ] The change contains nothing listed as out of scope in [requirements.md](requirements.md).
- [ ] `README.md` commands work as written.
- [ ] `specs/tech-stack.md` matches the installed dependencies.
- [ ] Phase 1 is ticked in `specs/roadmap.md`.
- [ ] `node_modules/` and `dist/` are not committed.

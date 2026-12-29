# Validation: Declare the Node Version

The phase can be merged when every check below passes.

## Supported versions

Run on Node 22.12.0 (the minimum) and on the latest Node 24. Use a separate copy of the project for each version, because `better-sqlite3` installs a binary specific to the Node version. The two copies can run at the same time.

| Check | Node 22.12.0 | Node 24 |
| --- | --- | --- |
| `npm ci` exits 0 | [ ] | [ ] |
| `npm run typecheck` exits 0 | [ ] | [ ] |
| `npm test` passes all tests (61 when this spec was written) | [ ] | [ ] |

## Unsupported version

On Node 22.6, starting without `node_modules`:

- [ ] `npm ci` exits with an error.
- [ ] The message includes `EBADENGINE`, the required range, and the actual version.
- [ ] No `node_modules` directory is created.

## Review

- [ ] `package.json`, `package-lock.json`, `.nvmrc`, `.npmrc`, `README.md`, and `specs/tech-stack.md` agree on the supported versions and default.
- [ ] The lockfile diff contains no dependency version changes.
- [ ] No files in `src/` or `tests/` changed.
- [ ] Phase 1 is marked done in `specs/roadmap.md`.

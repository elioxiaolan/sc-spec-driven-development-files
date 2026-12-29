# Requirements: Declare the Node Version

Roadmap: [Phase 1](../roadmap.md). Guidance: [mission](../mission.md), [tech stack](../tech-stack.md).

## Context

The project does not say which Node version it needs. The locked version of Vite, which Vitest uses, requires Node 20.19+ or 22.12+. On Node 22.6, `npm ci` succeeds with warnings, then the tests fail with a missing `rolldown` binding error that does not mention Node.

The mission promises reliable software. A new contributor should get a working setup, or a clear message saying what to change.

## Scope

- Declare the supported Node versions in `package.json` and `package-lock.json`.
- Set the default version in `.nvmrc`.
- Stop installation on unsupported versions with `.npmrc`.
- Add short setup instructions to `README.md`.
- Update `specs/tech-stack.md` and `specs/roadmap.md` to match.

## Out of scope

- Upgrading dependencies or addressing `npm audit` reports
- CI (Phase 9) and the production build (Phase 12)
- Installing or upgrading Node on anyone's machine
- Changes to application code or tests

## Decisions

| Decision | Choice | Reason |
| --- | --- | --- |
| Supported versions | `^22.12.0 \|\| ^24.0.0` | 22.12 is the minimum in the tech stack. Node 24 is supported for longer; Node 22 reaches end of life in April 2027. |
| Default version | 24 | New setups start on the longer-lived version. |
| Unsupported versions | Installation fails, using `engine-strict=true` | npm only warns by default, and the warning is easy to miss. |
| Odd-numbered and newer versions | Not supported | Node 23 is outside the range Vitest declares. The locked `better-sqlite3` lists support only up to Node 25. |

## Consequences

- `engine-strict` also applies to dependencies. A future dependency that excludes our Node version will fail to install.
- The check runs on installation only. Someone who switches to an older Node afterwards will not be stopped.
- `.nvmrc` only helps people whose version manager reads it. Others need the README instructions.

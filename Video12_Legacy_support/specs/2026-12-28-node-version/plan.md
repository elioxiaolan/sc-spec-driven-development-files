# Plan: Declare the Node Version

See [requirements.md](requirements.md) for scope and decisions.

## 1. Declare the versions

1. Add `"engines": { "node": "^22.12.0 || ^24.0.0" }` to `package.json`.
2. Create `.nvmrc` containing `24`.

## 2. Enforce them

1. Create `.npmrc` containing `engine-strict=true`.
2. Add the same `engines` entry to the root package in `package-lock.json` by hand. Running `npm install` with npm 10.8.2 also removes `libc` markers and changes unrelated entries.
3. Check the lockfile diff. Only the root `engines` entry should change, with no dependency version changes.

## 3. Document setup

1. Add a "Getting started" section to `README.md`: the supported Node versions, then `npm ci`, `npm run dev`, and `npm test`. Leave the stakeholder input unchanged.

## 4. Validate

1. Run every check in [validation.md](validation.md).

## 5. Update the constitution

1. In `specs/tech-stack.md`, update the runtime row and the Node version note to the supported range and default, and remove the "Node version" row from the gaps table.
2. In `specs/roadmap.md`, mark Phase 1 as done.

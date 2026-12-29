# Roadmap

Phases follow the order in [TODO.md](../TODO.md), then close the gaps in [tech-stack.md](tech-stack.md). Each phase is one small, reviewable change that leaves the app working. Write a feature spec before starting each feature.

## Done: MVP

- [x] Agent list and detail pages
- [x] Ailments and therapies lists
- [x] Appointment booking and confirmation
- [x] Staff dashboard
- [x] Styled error pages and request logging

## Setup

- [x] **Phase 1: Declare the Node version.** Add `engines` and `.nvmrc` for Node 22.12+ and 24, so the tests run for everyone.

## Now: Feedback form

Assumed: feedback is private, sent to clinic staff.

- [ ] **Phase 2: Store feedback.** Add the migration, type, and database tests.
- [ ] **Phase 3: Submit feedback.** Add the form, validation, thank-you page, and navigation link.
- [ ] **Phase 4: Read feedback.** Show recent feedback on the staff dashboard.

## Next: Customer reviews

Assumed: reviews are public, and separate from feedback.

- [ ] **Phase 5: Show reviews.** Add the migration, seed data, and a public reviews page.
- [ ] **Phase 6: Submit a review.** Add the form and validation.

Decide in the Phase 6 spec: whether staff approve reviews before they appear.

## Next: About us

- [ ] **Phase 7: About page.** Add the clinic's story, address, and navigation link.
- [ ] **Phase 8: Map.** Add a map of the address, with the address still readable as text.

Decide in the specs: the clinic's address (Phase 7), and a static image or an embedded map service (Phase 8).

## Later: Tooling

- [ ] **Phase 9: CI.** Run typecheck and tests on pull requests with GitHub Actions. The workflow must sit in `.github/` at the Git repository root, which is the parent of this directory.
- [ ] **Phase 10: Lint and format.** Choose and configure the tools, fix existing code, and add them to CI.
- [ ] **Phase 11: Self-host Pico CSS.** Serve it from `static/` and remove the CDN link.
- [ ] **Phase 12: Production build.** Make the compiled app run, include the migrations, and add a `start` script.

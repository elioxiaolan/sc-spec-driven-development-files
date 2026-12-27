# MVP — Validation

The branch can be merged when every item below is checked.

## Automated checks

Start from a clean install with `npm ci`.

- [x] `npm run validate` passes. It runs type checking, then the Vitest tests.
- [x] `npm run build` passes, and `dist/` contains no test files.
- [x] The tests use in-memory databases only, and do not create or change `data/agentclinic.db`.

### Database

The tests must confirm that:

- a database containing only the phase 2 migration and data upgrades with its agents and ailments unchanged, and gains the new sample data
- seeding again adds no rows and keeps edits
- every seeded ailment has a therapy
- foreign keys reject links to agents, ailments, and therapies that do not exist
- the unique index rejects a second active booking for the same agent and time, and allows one after a cancellation

### Pages

The tests must confirm that:

- every new page returns status 200, with the doctype, its own title, and exactly one `<h1>`
- each page in the navigation marks only its own link as current
- an agent's page shows that agent's ailments and no others
- recommended therapies match the agent's ailments, appear once each, and link to the booking form with both choices made
- `/therapies` and `/ailments` show the right links between them
- appointments are ordered by time, and each shows its own agent, therapy, and status
- an agent without ailments, and a clinic without appointments, show a message instead of an empty list
- the dashboard counts and list exclude past and cancelled appointments

### Forms

For each form, the tests must confirm that:

- valid input saves one record and redirects with status 303 to the right page
- each rule in [requirements.md](requirements.md#form-rules) rejects bad input with status 422, a message linked to its field, and nothing saved
- a rejected form keeps what was entered, with HTML characters escaped

They must also confirm that:

- limits are exact: 60 characters are accepted for a name and 61 are rejected
- a missing field, an unknown ID, an impossible date such as 30 February, a past time, and a time that is not on the hour are all rejected
- a conflicting booking is rejected, while the same time for another agent, or after a cancellation, is accepted
- cancelling keeps the appointment in the list as cancelled, and cancelling it again, or cancelling a past one, changes nothing
- unknown agents and appointments return status 404 for `GET` and `POST`

To prove the tests can fail, temporarily make each change below, see a test fail, then restore it.

- [x] A test fails when the conflict check is removed from the booking route.
- [x] A test fails when recommendations ignore the agent's ailments.
- [x] A test fails when the dashboard includes cancelled appointments.

## Walkthrough

Follow this in a browser, using only links, buttons, and forms. It also serves as the demo script. Start with no `data/` folder, and run `npm run dev`.

- [ ] 1. From the home page, open Agents and choose to register an agent.
- [ ] 2. Submit a name containing only spaces. A message appears next to the name, and the role and bio you entered are still there.
- [ ] 3. Correct the name and submit. The new agent's page opens, and says it has no ailments.
- [ ] 4. Record "Context overload". It appears on the page with at least one recommended therapy.
- [ ] 5. Follow a recommendation to the booking form. The agent and therapy are already chosen.
- [ ] 6. Book it for tomorrow at 10:00. It appears in the appointment list.
- [ ] 7. Book the same agent for the same time again. The form explains the conflict.
- [ ] 8. Open the dashboard. The booking is listed and counted.
- [ ] 9. Cancel the booking from the appointment list. It stays there, marked as cancelled.
- [ ] 10. Open the dashboard again. The booking is gone, and the count is one lower.
- [ ] 11. Restart the server. The agent, its ailment, and the cancelled booking are still there.

## Browser check

- [ ] The browser console shows no errors from the page. A missing `favicon.ico` and the expected 404 and 422 responses are acceptable.
- [ ] Every form can be completed and submitted using only the keyboard, with visible focus.

Check each page at each width. All content must be visible and readable, with no horizontal page scrolling. Buttons, form fields, and navigation links must be at least 44px tall.

| Page | 320px | 768px | 1280px |
| --- | --- | --- | --- |
| `/` | [ ] | [ ] | [ ] |
| `/agents` | [ ] | [ ] | [ ] |
| `/agents/new`, with errors | [ ] | [ ] | [ ] |
| `/agents/1` | [ ] | [ ] | [ ] |
| `/ailments` | [ ] | [ ] | [ ] |
| `/therapies` | [ ] | [ ] | [ ] |
| `/appointments` | [ ] | [ ] | [ ] |
| `/appointments/new`, with errors | [ ] | [ ] | [ ] |
| `/dashboard` | [ ] | [ ] | [ ] |
| `/agents/9999` | [ ] | [ ] | [ ] |

## Review

- [x] The change contains nothing listed as out of scope in [requirements.md](requirements.md).
- [x] In `src/`, SQL appears only in `src/db/`, and every value is passed as a bound parameter.
- [x] No dependencies were added.
- [x] `README.md` commands work as written.
- [x] `specs/tech-stack.md` matches the code.
- [ ] The phase 2 [validation](../2026-12-27-agents-and-ailments/validation.md) is complete, and phase 2 is ticked in `specs/roadmap.md`.
- [ ] Phases 3 to 12 are ticked in `specs/roadmap.md`.
- [ ] `CHANGELOG.md` is up to date.
- [x] `node_modules/`, `dist/`, and `data/` are not committed.

# MVP — Requirements

## Goal

One complete, demoable journey: register an agent, record its ailments, see which therapies help, book and cancel appointments, and see it all on a staff dashboard. This covers phases 3 to 12 of the [roadmap](../roadmap.md).

## Context

Phases 1 and 2 left a home page, browsable agents and ailments, a SQLite database with migrations and seed data, and shared navigation. Nothing can be added or changed from the browser yet.

The MVP meets Mary's need for a staff dashboard and Susan's for agents, ailments, therapies, and booking, as listed in the [mission](../mission.md). It keeps the patterns from the [phase 2 spec](../2026-12-27-agents-and-ailments/requirements.md) and the conventions in the [tech stack](../tech-stack.md).

## In scope

### Pages and forms

| Phase | Route | Result |
| --- | --- | --- |
| 3 | `GET /agents/new` | A form for a name, role, and bio, linked from the agent list. |
| 3 | `POST /agents` | Adds the agent, then redirects to its page. |
| 4, 7 | `GET /agents/:id` | Also shows the agent's ailments, a form to record another, and recommended therapies. |
| 5 | `POST /agents/:id/ailments` | Records an ailment, then redirects to the agent's page. |
| 6, 7 | `GET /therapies` | All therapies by name, each with its description and the ailments it treats. |
| 7 | `GET /ailments` | Also shows the therapies for each ailment. |
| 8 | `GET /appointments` | All appointments by start time, each with its agent, therapy, time, and status. |
| 9 | `GET /appointments/new` | A form to choose an agent, a therapy, and a time. |
| 9, 10 | `POST /appointments` | Books the appointment, then redirects to the list. |
| 11 | `POST /appointments/:id/cancel` | Cancels the appointment, then redirects to the list. |
| 12 | `GET /dashboard` | Counts, upcoming appointments, and links to register an agent and book. |

- Unknown agents and appointments get the existing 404 page, for `GET` and `POST`.
- The navigation gains Therapies, Appointments, and Dashboard, and still wraps at 320px.
- Lists and sections with nothing to show say so. A newly registered agent has no ailments, therapies, or appointments.

### Form rules

Text is trimmed before it is checked.

| Form | Rules |
| --- | --- |
| Register an agent | Name and role: required, up to 60 characters. Bio: required, up to 500 characters. |
| Record an ailment | An existing ailment that the agent does not already have. |
| Book an appointment | An existing agent and therapy, and a real date and time that is in the future and on the hour. The agent has no other active booking at that time. |

- A rejected form returns status 422, saves nothing, keeps what was entered, and shows a message next to each field that needs correcting. Each message is linked to its field with `aria-describedby`.
- A successful form redirects with status 303, so refreshing does not submit it again.
- Every rule is checked on the server. HTML attributes such as `required` only help the visitor sooner.

### Recommendations

A therapy is recommended when it treats at least one of the agent's ailments. Each appears once, says which of those ailments it helps, and links to the booking form with the agent and therapy already chosen.

### Appointments

- Each appointment lasts one hour and starts on the hour, so a conflict means two active bookings for one agent at the same start time.
- Different agents may book the same therapy at the same time.
- A cancelled appointment stays in the list, marked as cancelled in words, and frees its time.
- Only an active, upcoming appointment has a cancel button. Cancelling any other one changes nothing and returns to the list.

### Dashboard

- Counts of agents, recorded ailments (one for each agent and ailment pair), and upcoming appointments.
- Upcoming appointments, soonest first, with links to their agents. "Upcoming" means active and starting later than now.

### Database

| Migration | Tables |
| --- | --- |
| `002_create_agent_ailments.sql` | `agent_ailments`: `agent_id` and `ailment_id`, which together are the primary key |
| `003_create_therapies.sql` | `therapies`: `id`, unique `name`, `description`; `ailment_therapies`: `ailment_id` and `therapy_id`, which together are the primary key |
| `004_create_appointments.sql` | `appointments`: `id`, `agent_id`, `therapy_id`, `starts_at`, and `status`, either `booked` or `cancelled` |

- Every `_id` column is a foreign key, and every column is required.
- A unique index on agent and start time, covering only `booked` rows, also prevents double bookings.

### Seed data

- At least five playful therapies. Every ailment has at least one therapy.
- At least three agents have ailments, and at least one agent has none.
- At least three upcoming appointments and one cancelled one, dated relative to the day of seeding.

## Out of scope

| Item | Where it belongs |
| --- | --- |
| Agent dashboard | Phase 13 |
| Final home page copy and visuals | Phase 14 |
| Full browser, keyboard, and contrast review | Phase 15 |
| Creating new kinds of ailment or therapy | Not planned |
| Editing or deleting agents, removing ailments, rescheduling | Not planned |
| Therapists, rooms, opening hours, durations, and time zones | Not planned |
| Accounts and permissions | Out of scope in the [mission](../mission.md) |

## Decisions

Agreed with the user:

- **Scope:** the core journey, phases 3 to 12. Phases 13 to 15 come later.
- **Work order:** one task group per feature, from database to page with tests, in roadmap order, each with its own commit.
- **Merge check:** tests for every route, form error, and booking conflict, plus one scripted walkthrough and a browser check at three widths.

Technical defaults chosen while writing this spec:

- **"Record an ailment" picks from the clinic's list.** Therapies are matched to known ailments, so a newly typed one would have no recommendations.
- **Hour-long slots.** Conflicts become a simple equality check that a unique index can also enforce.
- **Times are clinic-local text,** such as `2027-01-04T10:00`. This is the format of `<input type="datetime-local">`, and it sorts correctly as text. The server's clock is the clinic's clock.
- **Queries receive the current time.** Functions that depend on "now" take it as an argument, so tests can choose it.
- **Check first, index as backup.** The booking route looks for a conflict so it can show a clear message. The index protects the data if that check is ever wrong.
- **Sample links use names.** Agent names are not unique, so seeding uses the first agent with a matching name, and skips links whose agent is missing. This also works for databases created in phase 2.
- **Plain HTML forms,** with no client JavaScript and no new dependencies.
- **A small shared form field component** for the label, control, and error message, because three forms need the same accessible markup.

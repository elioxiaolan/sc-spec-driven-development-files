# MVP — Plan

Do the groups in order. Each one leaves the app working and demoable. Scope and decisions are in [requirements.md](requirements.md).

Finish every group the same way:

- Add tests for its new queries, pages, and form errors, as listed in [validation.md](validation.md).
- Run `npm run validate`, and look at the changed pages at 320px and 1280px wide.
- Commit the group on its own.

## 1. Prepare the roadmap

1. In `specs/roadmap.md`, mark phases 3 to 12 as the MVP and link to this spec. Explain that they share one branch but are still built in order.

**Check:** the roadmap and this spec describe the same scope.

## 2. Register an agent (phase 3)

1. Create `src/views/form-field.tsx`, which renders a label, its control, and an error message linked to it.
2. Add `addAgent` to `src/db/agents.ts`.
3. Create `src/views/agent-form.tsx`, and add `GET /agents/new` and `POST /agents` to the agent routes, with validation.
4. Add form and button styles to `public/styles.css`, with controls at least 44px tall.
5. Link to the form from the agent list.

**Check:** a new agent appears in the list, and an empty form shows three errors.

## 3. Agent ailments (phase 4)

1. Add migration `002_create_agent_ailments.sql`, and seed the sample links by name.
2. Add `listAgentAilments` to `src/db/ailments.ts`.
3. Show the ailments on the agent's page, with a message when there are none.

**Check:** a seeded agent shows its ailments, a new agent shows the message, and a database from phase 2 upgrades without a reset.

## 4. Record an ailment (phase 5)

1. Add `recordAilment` to `src/db/ailments.ts`.
2. Add the form to the agent's page, offering only ailments the agent does not have. Hide it when none are left.
3. Add `POST /agents/:id/ailments`, with validation.

**Check:** recording an ailment shows it on the page, and sending the same one again is rejected.

## 5. Therapy list (phase 6)

1. Add migration `003_create_therapies.sql`, and seed therapies and their ailments.
2. Create `src/db/therapies.ts`, `src/views/therapy-list.tsx`, and `src/routes/therapies.tsx`.
3. Add Therapies to the navigation.

**Check:** `/therapies` shows every seeded therapy.

## 6. Recommended therapies (phase 7)

1. Add queries for the therapies recommended to an agent, and for the links between ailments and therapies.
2. Show recommendations on the agent's page, with the ailments each one helps.
3. Show therapies on `/ailments`, and ailments on `/therapies`.

**Check:** recording an ailment adds its therapies to the agent's page, with no duplicates.

## 7. Appointment list (phase 8)

1. Add migration `004_create_appointments.sql`, with the unique index on active bookings.
2. Create a small time helper that gives the current clinic time as text and formats a time for display.
3. Seed appointments relative to the current day.
4. Create `src/db/appointments.ts`, `src/views/appointment-list.tsx`, and `src/routes/appointments.tsx`.
5. Add Appointments to the navigation.

**Check:** `/appointments` shows the agent, therapy, time, and status, and fits at 320px wide.

## 8. Book an appointment (phase 9)

1. Add `bookAppointment` to `src/db/appointments.ts`.
2. Create `src/views/appointment-form.tsx`, and add `GET /appointments/new` and `POST /appointments`, with validation.
3. Read `agent` and `therapy` from the form's URL to choose them in advance, ignoring unknown values.
4. Link to the form from the appointment list and from each recommended therapy.

**Check:** following a recommendation and choosing a time creates a booking.

## 9. Prevent conflicts (phase 10)

1. Add a query that finds an agent's active booking at a given time.
2. Reject a conflicting booking with a message on the time field.
3. Test the index directly, by inserting a conflicting row.

**Check:** the same agent and time is rejected, while another agent at that time is accepted.

## 10. Cancel an appointment (phase 11)

1. Add `cancelAppointment` to `src/db/appointments.ts`.
2. Add the cancel route and a button for each active, upcoming appointment. Name the agent and time in the button's accessible label.

**Check:** a cancelled booking stays in the list, and its time can be booked again.

## 11. Staff dashboard (phase 12)

1. Add queries for the counts and the upcoming appointments.
2. Create `src/views/dashboard.tsx` and `src/routes/dashboard.tsx`.
3. Add Dashboard to the navigation.

**Check:** booking and cancelling change the counts and the list.

## 12. Final checks

1. Update `README.md` and `specs/tech-stack.md` wherever they no longer match the code.
2. Work through [validation.md](validation.md), including the walkthrough.
3. Tick phases 3 to 12 in `specs/roadmap.md`.

# Roadmap

Phases are deliberately small. Do them in order, one at a time. Phase 2 is larger: it combines the first browsing pages with the database behind them. From phase 3 on, each data feature is a thin slice from database to page.

Phases 3 to 12 make up the MVP. They share one branch and one [spec](2026-12-27-mvp/requirements.md), but are still built and committed in order, one at a time.

Every page follows the [responsive design rules](tech-stack.md#responsive-design) from the phase that adds it.

A phase is done when its result works in the browser at phone, tablet, and desktop widths, `npm run validate` passes, and these specs still match the code.

## Foundation

- [x] **1. Hello clinic:** Hono serves a responsive home page at `/` in a shared layout with a header, main, and footer, with a development script and route tests.
- [ ] **2. Agents and ailments:** Visitors can browse the clinic's agents and ailments, read from a SQLite database.
  - **Database:** SQLite opens at startup and runs numbered migrations, with sample agents and ailments as seed data.
  - **Navigation:** the shared header gains responsive navigation that works on phone, tablet, and desktop.
  - **Agent list:** seeded agents appear at `/agents`.
  - **Agent detail:** each agent has its own page, and unknown agents get a friendly 404.
  - **Ailment list:** seeded ailments appear at `/ailments`.

## Agents

- [ ] **3. Register an agent:** A validated form adds an agent.

## Ailments

- [ ] **4. Agent ailments:** An agent's page shows its ailments.
- [ ] **5. Record an ailment:** Staff can add an ailment to an agent.

## Therapies

- [ ] **6. Therapy list:** Seeded therapies appear at `/therapies`.
- [ ] **7. Recommended therapies:** Ailments link to therapies, and an agent's page shows the matches.

## Appointments

- [ ] **8. Appointment list:** Seeded appointments appear with agent, therapy, and time.
- [ ] **9. Book an appointment:** A form books a therapy for an agent at a chosen time.
- [ ] **10. Prevent conflicts:** An agent cannot be booked twice at the same time.
- [ ] **11. Cancel an appointment:** A booking can be cancelled and stays visible as cancelled.

## Dashboard

- [ ] **12. Staff dashboard:** Shows upcoming appointments and simple counts.
- [ ] **13. Agent dashboard:** Shows one agent's ailments, recommended therapies, and appointments. The agent is chosen from a list, with no login.

## Polish

- [ ] **14. Landing page:** Final home page copy and visuals, with a clear path to booking.
- [ ] **15. Browser and accessibility pass:** Check supported browsers, keyboard use, contrast, and a final responsive review of every page.

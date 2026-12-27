# Roadmap

Phases are deliberately small. Do them in order, one at a time. Phase 2 is larger: it combines the first browsing pages. From phase 3 on, each data feature is a thin slice from database to page.

Every page follows the [responsive design rules](tech-stack.md#responsive-design) from the phase that adds it.

A phase is done when its result works in the browser at phone, tablet, and desktop widths, `npm run validate` passes, and these specs still match the code.

## Foundation

- [x] **1. Hello clinic:** Hono serves a responsive home page at `/` in a shared layout with a header, main, and footer, with a development script and route tests.
- [ ] **2. Agents and ailments pages:** Visitors can browse the clinic's agents and ailments, using typed sample data in code until phase 3.
  - **Navigation:** the shared header gains responsive navigation that works on phone, tablet, and desktop.
  - **Agent list:** sample agents appear at `/agents`.
  - **Agent detail:** each agent has its own page, and unknown agents get a friendly 404.
  - **Ailment list:** sample ailments appear at `/ailments`.
- [ ] **3. Database:** SQLite opens at startup and runs numbered migrations. The sample agents and ailments move into it as seed data, and their pages read from it.

## Agents

- [ ] **4. Register an agent:** A validated form adds an agent.

## Ailments

- [ ] **5. Agent ailments:** An agent's page shows its ailments.
- [ ] **6. Record an ailment:** Staff can add an ailment to an agent.

## Therapies

- [ ] **7. Therapy list:** Seeded therapies appear at `/therapies`.
- [ ] **8. Recommended therapies:** Ailments link to therapies, and an agent's page shows the matches.

## Appointments

- [ ] **9. Appointment list:** Seeded appointments appear with agent, therapy, and time.
- [ ] **10. Book an appointment:** A form books a therapy for an agent at a chosen time.
- [ ] **11. Prevent conflicts:** An agent cannot be booked twice at the same time.
- [ ] **12. Cancel an appointment:** A booking can be cancelled and stays visible as cancelled.

## Dashboard

- [ ] **13. Staff dashboard:** Shows upcoming appointments and simple counts.
- [ ] **14. Agent dashboard:** Shows one agent's ailments, recommended therapies, and appointments. The agent is chosen from a list, with no login.

## Polish

- [ ] **15. Landing page:** Final home page copy and visuals, with a clear path to booking.
- [ ] **16. Browser and accessibility pass:** Check supported browsers, keyboard use, contrast, and a final responsive review of every page.

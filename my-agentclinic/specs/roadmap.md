# Roadmap

Phases are deliberately very small. Do them in order, one at a time. Each data feature is a thin slice from database to page.

Every page follows the [responsive design rules](tech-stack.md#responsive-design) from the phase that adds it.

A phase is done when its result works in the browser at phone, tablet, and desktop widths, `npm run validate` passes, and these specs still match the code.

## Foundation

- [x] **1. Hello clinic:** Hono serves a responsive home page at `/` in a shared layout with a header, main, and footer, with a development script and route tests.
- [ ] **2. Navigation:** The shared header gains responsive navigation that works on phone, tablet, and desktop.
- [ ] **3. Database:** SQLite opens at startup and runs numbered migrations.

## Agents

- [ ] **4. Agent list:** Seeded agents appear at `/agents`.
- [ ] **5. Agent detail:** Each agent has its own page, and unknown agents get a friendly 404.
- [ ] **6. Register an agent:** A validated form adds an agent.

## Ailments

- [ ] **7. Ailment list:** Seeded ailments appear at `/ailments`.
- [ ] **8. Agent ailments:** An agent's page shows its ailments.
- [ ] **9. Record an ailment:** Staff can add an ailment to an agent.

## Therapies

- [ ] **10. Therapy list:** Seeded therapies appear at `/therapies`.
- [ ] **11. Recommended therapies:** Ailments link to therapies, and an agent's page shows the matches.

## Appointments

- [ ] **12. Appointment list:** Seeded appointments appear with agent, therapy, and time.
- [ ] **13. Book an appointment:** A form books a therapy for an agent at a chosen time.
- [ ] **14. Prevent conflicts:** An agent cannot be booked twice at the same time.
- [ ] **15. Cancel an appointment:** A booking can be cancelled and stays visible as cancelled.

## Dashboard

- [ ] **16. Staff dashboard:** Shows upcoming appointments and simple counts.
- [ ] **17. Agent dashboard:** Shows one agent's ailments, recommended therapies, and appointments. The agent is chosen from a list, with no login.

## Polish

- [ ] **18. Landing page:** Final home page copy and visuals, with a clear path to booking.
- [ ] **19. Browser and accessibility pass:** Check supported browsers, keyboard use, contrast, and a final responsive review of every page.

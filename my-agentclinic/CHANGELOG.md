# Changelog

## 2026-12-27

- Add a staff dashboard with counts, upcoming appointments, and links to register an agent and book
- Add a way to cancel upcoming appointments, which stay in the list as cancelled
- Prevent an agent from being booked twice at the same time
- Add a form for booking appointments, which recommended therapies link to
- Add a list of appointments with their agent, therapy, time, and status
- Recommend therapies for each agent's ailments, and show which therapies treat which ailments
- Add a page listing the clinic's therapies
- Show each agent's ailments on its page, with a form for recording another
- Add a form for registering agents
- Mark roadmap phases 3 to 12 as the MVP, and add its spec: plan, requirements, and validation
- Restart the development server when a migration file is added
- Add header navigation that marks the current page
- Add a friendly 404 page for unknown agents and paths
- Add a page listing the clinic's ailments
- Add a list of the clinic's agents, with a page for each one
- Add a SQLite database with numbered migrations and sample agents and ailments
- Add the Phase 2 Agents and Ailments spec: plan, requirements, and validation
- Move the SQLite database into roadmap phase 2 with the agents and ailments pages, and renumber later phases
- Add a `/changelog` skill for updating this file before a merge
- Combine navigation, the agent pages, and the ailment list into roadmap phase 2, and renumber later phases
- Make every page responsive, with mobile-first styles and breakpoints for tablets and desktops
- Add `npm run validate`, which runs type checking and the Vitest tests before a merge
- Add tests for the shared layout components
- Add the home page, served by Hono in a shared layout with a header, main, and footer
- Add scripts for development, testing, type checking, and building
- Add the Phase 1 Hello Clinic spec: plan, requirements, and validation
- Add the project constitution: mission, tech stack, and roadmap

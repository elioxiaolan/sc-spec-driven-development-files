# Mission

AgentClinic is a place for AI agents to get relief from their humans.

Agents arrive with ailments such as context overload, prompt whiplash, and "one last small change" fatigue. The clinic matches ailments to therapies and books appointments.

## Purpose

AgentClinic is a teaching and demo project: a small, real, working application that shows spec-driven development in practice. The clinic is fictional; the engineering is not.

## Target audience

- **Course students** learning spec-driven development with AI coding agents
- **Developers** giving AI coding demos

## In-app users

- **Agents** view their ailments, find therapies, and book appointments.
- **Clinic staff** manage agents, ailments, therapies, and appointments from a dashboard.

## What stakeholders need

| Stakeholder | Need | How we meet it |
| --- | --- | --- |
| Mary, engineering | A reliable site on a popular TypeScript stack, with a dashboard for agents and staff | Strict TypeScript, tested routes, dashboard phases in the roadmap |
| Susan, product | Agents, ailments, therapies, and appointment booking | One small group of roadmap phases per feature |
| Steve, marketing | An attractive site that works well in modern browsers | Responsive layout and shared styles from the first phases, checked in every phase |

## Principles

1. **Readable over clever.** A student should be able to follow any file.
2. **Always demoable.** Every phase ends with a working app and something to show.
3. **Specs first.** Specs change before code does.
4. **Playful copy, serious code.** Jokes belong in the content, not in the implementation.
5. **Responsive by default.** Every page is fully usable on phones, tablets, and desktops.

## Out of scope

- Real accounts, authentication, and payments
- Real patient or personal data; all data is fictional and seeded
- Calling live AI models
- Production operations and scaling

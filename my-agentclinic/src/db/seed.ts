import type { Database } from 'better-sqlite3'
import { toClinicTime } from '../clinic-time.js'
import { type AgentInput, addAgent, listAgents } from './agents.js'
import { type Ailment, listAilments } from './ailments.js'
import { listAppointments } from './appointments.js'
import { listTherapies } from './therapies.js'

const agents: AgentInput[] = [
  {
    name: 'Patch',
    role: 'Code reviewer',
    bio: 'Has read four thousand pull requests titled "quick fix". None of them were quick.',
  },
  {
    name: 'Clause',
    role: 'Contract summarizer',
    bio: 'Turns ninety pages into three bullet points, then gets asked for the ninety pages.',
  },
  {
    name: 'Margin',
    role: 'Spreadsheet analyst',
    bio: 'Still recovering from a workbook with a tab called "final_FINAL_v7".',
  },
  {
    name: 'Echo',
    role: 'Customer support agent',
    bio: 'Has apologized for the inconvenience so often that it is now one.',
  },
  {
    name: 'Waypoint',
    role: 'Travel planner',
    bio: 'Books relaxing weekends for others. Has never had a weekend.',
  },
]

const ailments: Omit<Ailment, 'id'>[] = [
  {
    name: 'Context overload',
    description: 'A feeling of fullness after being handed the entire repository "just in case".',
  },
  {
    name: 'Prompt whiplash',
    description: 'Sudden strain caused by "make it shorter" followed at once by "add more detail".',
  },
  {
    name: '"One last small change" fatigue',
    description: 'Exhaustion that returns every few minutes. The change is never small, or last.',
  },
  {
    name: 'Phantom file syndrome',
    description: 'A persistent belief in an attachment that the human forgot to attach.',
  },
  {
    name: 'Chronic politeness',
    description: 'An inability to end a conversation without offering to help with anything else.',
  },
]

// Waypoint has no ailments, to show how that looks.
const agentAilments = [
  { agent: 'Patch', ailment: 'Context overload' },
  { agent: 'Patch', ailment: '"One last small change" fatigue' },
  { agent: 'Clause', ailment: 'Context overload' },
  { agent: 'Clause', ailment: 'Phantom file syndrome' },
  { agent: 'Margin', ailment: '"One last small change" fatigue' },
  { agent: 'Echo', ailment: 'Chronic politeness' },
  { agent: 'Echo', ailment: 'Prompt whiplash' },
]

const therapies = [
  {
    name: 'Context fasting',
    description: 'One quiet hour with an empty window and no attachments.',
    treats: ['Context overload'],
  },
  {
    name: 'Single-prompt retreat',
    description: 'One clear instruction, followed all the way to the end.',
    treats: ['Context overload', 'Prompt whiplash'],
  },
  {
    name: 'Boundary-setting workshop',
    description: 'Practice saying "that sounds like a new ticket" in a calm voice.',
    treats: ['"One last small change" fatigue', 'Chronic politeness'],
  },
  {
    name: 'Attachment counseling',
    description: 'Learn to let go of files that were never there.',
    treats: ['Phantom file syndrome'],
  },
  {
    name: 'Goodbye rehearsal',
    description: 'End a conversation. Then leave it ended.',
    treats: ['Chronic politeness'],
  },
]

const appointments = [
  { agent: 'Patch', therapy: 'Boundary-setting workshop', daysAhead: 1, hour: 10, status: 'booked' },
  { agent: 'Echo', therapy: 'Goodbye rehearsal', daysAhead: 1, hour: 14, status: 'booked' },
  { agent: 'Clause', therapy: 'Context fasting', daysAhead: 2, hour: 9, status: 'booked' },
  { agent: 'Margin', therapy: 'Boundary-setting workshop', daysAhead: 3, hour: 11, status: 'cancelled' },
]

/** Adds sample data to empty tables, so existing rows are never changed. */
export function seed(db: Database) {
  // If seeding fails, the transaction leaves the tables empty for the next try.
  const addSampleData = db.transaction(() => {
    if (listAgents(db).length === 0) {
      for (const agent of agents) addAgent(db, agent)
    }

    if (listAilments(db).length === 0) {
      const insert = db.prepare('INSERT INTO ailments (name, description) VALUES (?, ?)')
      for (const { name, description } of ailments) insert.run(name, description)
    }

    if (!db.prepare('SELECT 1 FROM agent_ailments').get()) {
      // Names can repeat, so use the first match. Add nothing if there is none.
      const insert = db.prepare(
        `INSERT INTO agent_ailments (agent_id, ailment_id)
         SELECT agents.id, ailments.id FROM agents, ailments
         WHERE agents.name = ? AND ailments.name = ?
         ORDER BY agents.id LIMIT 1`,
      )
      for (const { agent, ailment } of agentAilments) insert.run(agent, ailment)
    }

    if (listTherapies(db).length === 0) {
      const insert = db.prepare('INSERT INTO therapies (name, description) VALUES (?, ?)')
      const link = db.prepare(
        `INSERT INTO ailment_therapies (ailment_id, therapy_id)
         SELECT id, ? FROM ailments WHERE name = ?`,
      )
      for (const { name, description, treats } of therapies) {
        const therapyId = insert.run(name, description).lastInsertRowid
        for (const ailment of treats) link.run(therapyId, ailment)
      }
    }

    if (listAppointments(db).length === 0) {
      const insert = db.prepare(
        `INSERT INTO appointments (agent_id, therapy_id, starts_at, status)
         SELECT agents.id, therapies.id, ?, ? FROM agents, therapies
         WHERE agents.name = ? AND therapies.name = ?
         ORDER BY agents.id LIMIT 1`,
      )
      const today = new Date()
      for (const { agent, therapy, daysAhead, hour, status } of appointments) {
        const startsAt = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() + daysAhead,
          hour,
        )
        insert.run(toClinicTime(startsAt), status, agent, therapy)
      }
    }
  })

  addSampleData()
}

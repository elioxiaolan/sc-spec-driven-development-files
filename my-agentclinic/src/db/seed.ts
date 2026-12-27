import type { Database } from 'better-sqlite3'
import { type AgentInput, addAgent, listAgents } from './agents.js'
import { type Ailment, listAilments } from './ailments.js'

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
  })

  addSampleData()
}

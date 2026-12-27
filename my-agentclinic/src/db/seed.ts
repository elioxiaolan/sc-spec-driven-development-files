import type { Database } from 'better-sqlite3'
import { type Agent, listAgents } from './agents.js'
import { type Ailment, listAilments } from './ailments.js'

const agents: Omit<Agent, 'id'>[] = [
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

/** Adds sample data to empty tables, so existing rows are never changed. */
export function seed(db: Database) {
  // If seeding fails, the transaction leaves the tables empty for the next try.
  const addSampleData = db.transaction(() => {
    if (listAgents(db).length === 0) {
      const insert = db.prepare('INSERT INTO agents (name, role, bio) VALUES (?, ?, ?)')
      for (const { name, role, bio } of agents) insert.run(name, role, bio)
    }

    if (listAilments(db).length === 0) {
      const insert = db.prepare('INSERT INTO ailments (name, description) VALUES (?, ?)')
      for (const { name, description } of ailments) insert.run(name, description)
    }
  })

  addSampleData()
}

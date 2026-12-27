import type { Database } from 'better-sqlite3'

export type Agent = {
  id: number
  name: string
  role: string
  bio: string
}

/** What a visitor enters. The database adds the ID. */
export type AgentInput = Omit<Agent, 'id'>

export function listAgents(db: Database): Agent[] {
  return db
    .prepare<[], Agent>('SELECT id, name, role, bio FROM agents ORDER BY name COLLATE NOCASE')
    .all()
}

export function findAgent(db: Database, id: number): Agent | undefined {
  return db
    .prepare<[number], Agent>('SELECT id, name, role, bio FROM agents WHERE id = ?')
    .get(id)
}

/** Adds an agent and returns its ID. */
export function addAgent(db: Database, { name, role, bio }: AgentInput): number {
  const result = db
    .prepare('INSERT INTO agents (name, role, bio) VALUES (?, ?, ?)')
    .run(name, role, bio)
  return Number(result.lastInsertRowid)
}

export function countAgents(db: Database): number {
  return db.prepare<[], number>('SELECT COUNT(*) FROM agents').pluck().get() ?? 0
}

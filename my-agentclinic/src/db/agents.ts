import type { Database } from 'better-sqlite3'

export type Agent = {
  id: number
  name: string
  role: string
  bio: string
}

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

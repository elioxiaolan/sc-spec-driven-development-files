import type { Database } from 'better-sqlite3'

export type Ailment = {
  id: number
  name: string
  description: string
}

export function listAilments(db: Database): Ailment[] {
  return db
    .prepare<[], Ailment>('SELECT id, name, description FROM ailments ORDER BY name COLLATE NOCASE')
    .all()
}

export function listAgentAilments(db: Database, agentId: number): Ailment[] {
  return db
    .prepare<[number], Ailment>(
      `SELECT ailments.id, ailments.name, ailments.description
       FROM ailments
       JOIN agent_ailments ON agent_ailments.ailment_id = ailments.id
       WHERE agent_ailments.agent_id = ?
       ORDER BY ailments.name COLLATE NOCASE`,
    )
    .all(agentId)
}

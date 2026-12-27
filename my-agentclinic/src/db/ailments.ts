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

/** An ailment with the names of its therapies, joined by commas. */
export type AilmentMatch = Ailment & { therapyNames: string | null }

export function listAilmentsWithTherapies(db: Database): AilmentMatch[] {
  return db
    .prepare<[], AilmentMatch>(
      `SELECT ailments.id, ailments.name, ailments.description,
         group_concat(therapies.name, ', ' ORDER BY therapies.name COLLATE NOCASE) AS therapyNames
       FROM ailments
       LEFT JOIN ailment_therapies ON ailment_therapies.ailment_id = ailments.id
       LEFT JOIN therapies ON therapies.id = ailment_therapies.therapy_id
       GROUP BY ailments.id
       ORDER BY ailments.name COLLATE NOCASE`,
    )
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

export function recordAilment(db: Database, agentId: number, ailmentId: number) {
  db.prepare('INSERT INTO agent_ailments (agent_id, ailment_id) VALUES (?, ?)').run(
    agentId,
    ailmentId,
  )
}

/** Counts recorded ailments: one for each agent and ailment pair. */
export function countRecordedAilments(db: Database): number {
  return db.prepare<[], number>('SELECT COUNT(*) FROM agent_ailments').pluck().get() ?? 0
}

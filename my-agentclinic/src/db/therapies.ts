import type { Database } from 'better-sqlite3'

export type Therapy = {
  id: number
  name: string
  description: string
}

export function listTherapies(db: Database): Therapy[] {
  return db
    .prepare<[], Therapy>(
      'SELECT id, name, description FROM therapies ORDER BY name COLLATE NOCASE',
    )
    .all()
}

/** A therapy with the names of ailments it treats, joined by commas. */
export type TherapyMatch = Therapy & { ailmentNames: string | null }

export function listTherapiesWithAilments(db: Database): TherapyMatch[] {
  return db
    .prepare<[], TherapyMatch>(
      `SELECT therapies.id, therapies.name, therapies.description,
         group_concat(ailments.name, ', ' ORDER BY ailments.name COLLATE NOCASE) AS ailmentNames
       FROM therapies
       LEFT JOIN ailment_therapies ON ailment_therapies.therapy_id = therapies.id
       LEFT JOIN ailments ON ailments.id = ailment_therapies.ailment_id
       GROUP BY therapies.id
       ORDER BY therapies.name COLLATE NOCASE`,
    )
    .all()
}

/** Lists therapies that treat an agent's ailments, naming only those ailments. */
export function listRecommendedTherapies(db: Database, agentId: number): TherapyMatch[] {
  return db
    .prepare<[number], TherapyMatch>(
      `SELECT therapies.id, therapies.name, therapies.description,
         group_concat(ailments.name, ', ' ORDER BY ailments.name COLLATE NOCASE) AS ailmentNames
       FROM therapies
       JOIN ailment_therapies ON ailment_therapies.therapy_id = therapies.id
       JOIN ailments ON ailments.id = ailment_therapies.ailment_id
       JOIN agent_ailments ON agent_ailments.ailment_id = ailments.id
       WHERE agent_ailments.agent_id = ?
       GROUP BY therapies.id
       ORDER BY therapies.name COLLATE NOCASE`,
    )
    .all(agentId)
}

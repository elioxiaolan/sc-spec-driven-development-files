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

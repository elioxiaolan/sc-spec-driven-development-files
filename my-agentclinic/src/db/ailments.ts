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

import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Database } from 'better-sqlite3'

// Relative to the project root, because the build does not copy SQL files.
const migrationsFolder = './src/db/migrations'

/** Applies migration files that have not run yet, in name order. */
export function migrate(db: Database) {
  db.exec('CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY)')

  const findApplied = db.prepare('SELECT name FROM migrations WHERE name = ?')
  const recordApplied = db.prepare('INSERT INTO migrations (name) VALUES (?)')

  // If a migration fails, its transaction undoes all of its changes.
  const apply = db.transaction((file: string) => {
    db.exec(readFileSync(join(migrationsFolder, file), 'utf8'))
    recordApplied.run(file)
  })

  const files = readdirSync(migrationsFolder)
    .filter((file) => file.endsWith('.sql'))
    .sort()

  for (const file of files) {
    if (!findApplied.get(file)) apply(file)
  }
}

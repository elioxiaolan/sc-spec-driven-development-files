import SQLite, { type Database } from 'better-sqlite3'
import { migrate } from './migrate.js'

/** Opens a database file, or a temporary database for ':memory:'. */
export function openDatabase(path: string): Database {
  const db = new SQLite(path)
  db.pragma('foreign_keys = ON')
  migrate(db)
  return db
}

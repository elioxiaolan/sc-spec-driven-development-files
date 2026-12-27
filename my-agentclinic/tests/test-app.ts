import { createApp } from '../src/app.js'
import { openDatabase } from '../src/db/connection.js'
import { seed } from '../src/db/seed.js'

/** Creates an app with its own seeded, in-memory database. */
export function createTestApp() {
  const db = openDatabase(':memory:')
  seed(db)
  return { app: createApp(db), db }
}

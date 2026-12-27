import { createApp } from '../src/app.js'
import { openDatabase } from '../src/db/connection.js'
import { seed } from '../src/db/seed.js'

/** Creates an app with its own seeded, in-memory database. */
export function createTestApp() {
  const db = openDatabase(':memory:')
  seed(db)
  return { app: createApp(db), db }
}

type App = ReturnType<typeof createApp>

/** Submits a form the way a browser does. */
export function postForm(app: App, path: string, fields: Record<string, string>) {
  return app.request(path, { method: 'POST', body: new URLSearchParams(fields) })
}

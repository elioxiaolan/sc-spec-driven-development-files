import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { listTherapiesWithAilments } from '../db/therapies.js'
import { TherapyList } from '../views/therapy-list.js'

export function therapyRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) => c.html(<TherapyList therapies={listTherapiesWithAilments(db)} />))

  return routes
}

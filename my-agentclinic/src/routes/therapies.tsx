import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { listTherapies } from '../db/therapies.js'
import { TherapyList } from '../views/therapy-list.js'

export function therapyRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) => c.html(<TherapyList therapies={listTherapies(db)} />))

  return routes
}

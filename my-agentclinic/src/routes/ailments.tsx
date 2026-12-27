import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { listAilmentsWithTherapies } from '../db/ailments.js'
import { AilmentList } from '../views/ailment-list.js'

export function ailmentRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) => c.html(<AilmentList ailments={listAilmentsWithTherapies(db)} />))

  return routes
}

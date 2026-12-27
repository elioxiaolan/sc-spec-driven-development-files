import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { listAilments } from '../db/ailments.js'
import { AilmentList } from '../views/ailment-list.js'

export function ailmentRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) => c.html(<AilmentList ailments={listAilments(db)} />))

  return routes
}

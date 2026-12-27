import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { toClinicTime } from '../clinic-time.js'
import { countAgents } from '../db/agents.js'
import { countRecordedAilments } from '../db/ailments.js'
import { listUpcomingAppointments } from '../db/appointments.js'
import { Dashboard } from '../views/dashboard.js'

export function dashboardRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) =>
    c.html(
      <Dashboard
        agentCount={countAgents(db)}
        ailmentCount={countRecordedAilments(db)}
        upcomingAppointments={listUpcomingAppointments(db, toClinicTime(new Date()))}
      />,
    ),
  )

  return routes
}

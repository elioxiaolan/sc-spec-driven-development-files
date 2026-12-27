import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { listAppointments } from '../db/appointments.js'
import { AppointmentList } from '../views/appointment-list.js'

export function appointmentRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) => c.html(<AppointmentList appointments={listAppointments(db)} />))

  return routes
}

import type { Database } from 'better-sqlite3'

export type Appointment = {
  id: number
  agentId: number
  agentName: string
  therapyName: string
  /** Clinic time, such as 2027-01-04T10:00. */
  startsAt: string
  status: 'booked' | 'cancelled'
}

const selectAppointments = `
  SELECT appointments.id, agents.id AS agentId, agents.name AS agentName,
    therapies.name AS therapyName, starts_at AS startsAt, status
  FROM appointments
  JOIN agents ON agents.id = agent_id
  JOIN therapies ON therapies.id = therapy_id`

export function listAppointments(db: Database): Appointment[] {
  return db
    .prepare<[], Appointment>(
      `${selectAppointments} ORDER BY starts_at, agents.name COLLATE NOCASE, appointments.id`,
    )
    .all()
}

type Booking = {
  agentId: number
  therapyId: number
  startsAt: string
}

export function bookAppointment(db: Database, { agentId, therapyId, startsAt }: Booking) {
  db.prepare(
    `INSERT INTO appointments (agent_id, therapy_id, starts_at, status)
     VALUES (?, ?, ?, 'booked')`,
  ).run(agentId, therapyId, startsAt)
}

/** Checks whether an agent has an active booking at a given time. */
export function hasBookingAt(db: Database, agentId: number, startsAt: string): boolean {
  const booking = db
    .prepare(
      `SELECT 1 FROM appointments
       WHERE agent_id = ? AND starts_at = ? AND status = 'booked'`,
    )
    .get(agentId, startsAt)
  return booking !== undefined
}

export function findAppointment(db: Database, id: number): Appointment | undefined {
  return db
    .prepare<[number], Appointment>(`${selectAppointments} WHERE appointments.id = ?`)
    .get(id)
}

/** An active appointment that has not started yet. */
export function isUpcoming({ status, startsAt }: Appointment, now: string): boolean {
  return status === 'booked' && startsAt > now
}

/** Cancels an upcoming appointment. Any other appointment stays as it is. */
export function cancelAppointment(db: Database, id: number, now: string) {
  db.prepare(
    `UPDATE appointments SET status = 'cancelled'
     WHERE id = ? AND status = 'booked' AND starts_at > ?`,
  ).run(id, now)
}

/** Lists active appointments that have not started yet, soonest first. */
export function listUpcomingAppointments(db: Database, now: string): Appointment[] {
  return db
    .prepare<[string], Appointment>(
      `${selectAppointments}
       WHERE status = 'booked' AND starts_at > ?
       ORDER BY starts_at, agents.name COLLATE NOCASE, appointments.id`,
    )
    .all(now)
}

import { describe, expect, test } from 'vitest'
import { createApp } from '../src/app.js'
import { addAgent } from '../src/db/agents.js'
import { listAilments, recordAilment } from '../src/db/ailments.js'
import { bookAppointment, cancelAppointment, listAppointments } from '../src/db/appointments.js'
import { openDatabase } from '../src/db/connection.js'
import { listTherapies } from '../src/db/therapies.js'
import { createTestApp } from './test-app.js'

const nextYear = new Date().getFullYear() + 1

/** A clinic with one agent, one ailment, and no appointments. */
function setUp() {
  const { app, db } = createTestApp()
  db.exec('DELETE FROM appointments; DELETE FROM agent_ailments; DELETE FROM agents')
  const agentId = addAgent(db, { name: 'Ping', role: 'Role', bio: 'Bio' })
  recordAilment(db, agentId, listAilments(db)[0].id)
  const book = (startsAt: string) =>
    bookAppointment(db, { agentId, therapyId: listTherapies(db)[0].id, startsAt })
  return { app, db, agentId, book }
}

async function readDashboard(app: ReturnType<typeof createApp>) {
  const response = await app.request('/dashboard')
  const body = await response.text()
  return {
    response,
    body,
    counts: [...body.matchAll(/<dd>(\d+)<\/dd>/g)].map((match) => Number(match[1])),
    times: [...body.matchAll(/<time datetime="(.*?)">/g)].map((match) => match[1]),
  }
}

describe('GET /dashboard', () => {
  test('returns a complete page with its own title, one heading, and links to both forms', async () => {
    const { response, body } = await readDashboard(createTestApp().app)

    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Dashboard | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
    expect(body).toContain('<a href="/dashboard" aria-current="page">')
    expect(body).toContain('href="/agents/new"')
    expect(body).toContain('href="/appointments/new"')
  })

  test('counts and lists only upcoming appointments, soonest first', async () => {
    const { app, db, agentId, book } = setUp()
    book(`${nextYear}-06-02T10:00`)
    book(`${nextYear}-06-01T10:00`)
    book(`${nextYear}-06-03T10:00`)
    book('2020-01-01T10:00')
    const last = listAppointments(db).at(-1)!
    cancelAppointment(db, last.id, '2020-01-01T00:00')

    const { body, counts, times } = await readDashboard(app)

    // Agents, recorded ailments, and upcoming appointments.
    expect(counts).toEqual([1, 1, 2])
    expect(times).toEqual([`${nextYear}-06-01T10:00`, `${nextYear}-06-02T10:00`])
    expect(body).toContain(`<a href="/agents/${agentId}">Ping</a>`)
  })

  test('shows a message for an empty clinic', async () => {
    const { body, counts } = await readDashboard(createApp(openDatabase(':memory:')))

    expect(counts).toEqual([0, 0, 0])
    expect(body).toContain('No upcoming appointments.')
  })
})

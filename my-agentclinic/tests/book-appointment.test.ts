import { describe, expect, test } from 'vitest'
import { toClinicTime } from '../src/clinic-time.js'
import { addAgent } from '../src/db/agents.js'
import { bookAppointment, listAppointments } from '../src/db/appointments.js'
import { listTherapies } from '../src/db/therapies.js'
import { createTestApp, postForm } from './test-app.js'

const nextYear = new Date().getFullYear() + 1
const startsAt = `${nextYear}-06-01T10:00`

function setUp() {
  const { app, db } = createTestApp()
  const agentId = addAgent(db, { name: 'Ping', role: 'Role', bio: 'Bio' })
  const therapy = listTherapies(db)[0]
  const valid = { agent: String(agentId), therapy: String(therapy.id), startsAt }
  return { app, db, agentId, therapy, valid }
}

describe('GET /appointments/new', () => {
  test('shows the form with nothing chosen', async () => {
    const { app } = setUp()
    const response = await app.request('/appointments/new')
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Book an appointment | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
    expect(body).not.toContain('selected')
    expect(body).not.toContain('form-error')
  })

  test('ignores unknown choices in the URL', async () => {
    const { app } = setUp()
    const response = await app.request('/appointments/new?agent=9999&therapy=abc')

    expect(response.status).toBe(200)
    expect(await response.text()).not.toContain('selected')
  })

  test('is linked from the appointment list', async () => {
    const { app } = setUp()

    expect(await (await app.request('/appointments')).text()).toContain('href="/appointments/new"')
  })
})

describe('POST /appointments', () => {
  test('books the appointment and redirects to the list', async () => {
    const { app, db, agentId, therapy, valid } = setUp()
    const before = listAppointments(db).length
    const response = await postForm(app, '/appointments', valid)

    expect(response.status).toBe(303)
    expect(response.headers.get('location')).toBe('/appointments')
    expect(listAppointments(db)).toHaveLength(before + 1)
    expect(listAppointments(db)).toContainEqual({
      id: expect.any(Number),
      agentId,
      agentName: 'Ping',
      therapyName: therapy.name,
      startsAt,
      status: 'booked',
    })
  })

  // The current hour has already started, so it is in the past.
  const currentHour = `${toClinicTime(new Date()).slice(0, 13)}:00`

  test.each([
    ['agent', '', 'Choose an agent from the list.'],
    ['agent', '9999', 'Choose an agent from the list.'],
    ['therapy', '', 'Choose a therapy from the list.'],
    ['therapy', '9999', 'Choose a therapy from the list.'],
    ['startsAt', '', 'Enter a real date and time.'],
    ['startsAt', `${nextYear}-02-30T10:00`, 'Enter a real date and time.'],
    ['startsAt', `${nextYear}-06-01T10:30`, 'Choose a time on the hour, such as 10:00.'],
    ['startsAt', '2020-01-01T10:00', 'Choose a time in the future.'],
    ['startsAt', currentHour, 'Choose a time in the future.'],
  ])('rejects %s "%s"', async (field, value, message) => {
    const { app, db, valid } = setUp()
    const before = listAppointments(db)

    const response = await postForm(app, '/appointments', { ...valid, [field]: value })
    const body = await response.text()

    expect(response.status).toBe(422)
    expect(body).toContain(`<p class="form-error" id="${field}-error">${message}</p>`)
    expect(body.match(/form-error/g)).toHaveLength(1)
    expect(body).toContain(`aria-describedby="${field}-error"`)
    expect(listAppointments(db)).toEqual(before)
  })

  test('reports every missing field at once', async () => {
    const { app } = setUp()
    const body = await (await postForm(app, '/appointments', {})).text()

    expect(body.match(/form-error/g)).toHaveLength(3)
  })

  test('keeps and escapes what was entered', async () => {
    const { app, valid } = setUp()
    const body = await (
      await postForm(app, '/appointments', { ...valid, startsAt: '"><b>' })
    ).text()

    expect(body).toContain(`<option value="${valid.agent}" selected="">`)
    expect(body).toContain(`<option value="${valid.therapy}" selected="">`)
    expect(body).toContain('value="&quot;&gt;&lt;b&gt;"')
    expect(body).not.toContain('<b>')
  })
})

describe('booking conflicts', () => {
  test('are rejected with a message on the time', async () => {
    const { app, db, valid } = setUp()
    await postForm(app, '/appointments', valid)
    const before = listAppointments(db)

    // Another therapy at the same time is still a conflict.
    const therapy = String(listTherapies(db)[1].id)
    const response = await postForm(app, '/appointments', { ...valid, therapy })

    expect(response.status).toBe(422)
    expect(await response.text()).toContain(
      'id="startsAt-error">This agent already has an appointment at that time.</p>',
    )
    expect(listAppointments(db)).toEqual(before)
  })

  test('do not affect other agents or other times', async () => {
    const { app, db, valid } = setUp()
    const other = String(addAgent(db, { name: 'Pong', role: 'Role', bio: 'Bio' }))
    await postForm(app, '/appointments', valid)

    const sameTime = await postForm(app, '/appointments', { ...valid, agent: other })
    const nextHour = await postForm(app, '/appointments', {
      ...valid,
      startsAt: `${nextYear}-06-01T11:00`,
    })

    expect(sameTime.status).toBe(303)
    expect(nextHour.status).toBe(303)
  })

  test('are also prevented by the database, except after a cancellation', () => {
    const { db, agentId, therapy } = setUp()
    const booking = { agentId, therapyId: therapy.id, startsAt }
    bookAppointment(db, booking)
    expect(() => bookAppointment(db, booking)).toThrow('UNIQUE')

    db.prepare("UPDATE appointments SET status = 'cancelled' WHERE agent_id = ?").run(agentId)
    expect(() => bookAppointment(db, booking)).not.toThrow()
  })
})

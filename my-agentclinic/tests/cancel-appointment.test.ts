import { describe, expect, test } from 'vitest'
import { bookAppointment, findAppointment, listAppointments } from '../src/db/appointments.js'
import { addAgent } from '../src/db/agents.js'
import { listTherapies } from '../src/db/therapies.js'
import { createTestApp, postForm } from './test-app.js'

/** Books one appointment for a new agent and returns its ID. */
function setUp(startsAt = `${new Date().getFullYear() + 1}-06-01T10:00`) {
  const { app, db } = createTestApp()
  const agentId = addAgent(db, { name: 'Ping', role: 'Role', bio: 'Bio' })
  const booking = { agentId, therapyId: listTherapies(db)[0].id, startsAt }
  bookAppointment(db, booking)
  const id = listAppointments(db).find((appointment) => appointment.agentId === agentId)!.id
  return { app, db, id, booking, path: `/appointments/${id}/cancel` }
}

describe('POST /appointments/:id/cancel', () => {
  test('cancels only that appointment and keeps it in the list', async () => {
    const { app, db, id, path } = setUp()
    const expected = listAppointments(db).map((appointment) =>
      appointment.id === id ? { ...appointment, status: 'cancelled' } : appointment,
    )
    const response = await postForm(app, path, {})

    expect(response.status).toBe(303)
    expect(response.headers.get('location')).toBe('/appointments')
    expect(listAppointments(db)).toEqual(expected)
  })

  test('frees the time for another booking', async () => {
    const { app, booking, path } = setUp()
    await postForm(app, path, {})
    const response = await postForm(app, '/appointments', {
      agent: String(booking.agentId),
      therapy: String(booking.therapyId),
      startsAt: booking.startsAt,
    })

    expect(response.status).toBe(303)
  })

  test('changes nothing the second time', async () => {
    const { app, db, path } = setUp()
    await postForm(app, path, {})
    const before = listAppointments(db)

    expect((await postForm(app, path, {})).status).toBe(303)
    expect(listAppointments(db)).toEqual(before)
  })

  test('changes nothing for a past appointment', async () => {
    const { app, db, id, path } = setUp('2020-01-01T10:00')

    expect((await postForm(app, path, {})).status).toBe(303)
    expect(findAppointment(db, id)?.status).toBe('booked')
  })

  test.each(['/appointments/9999/cancel', '/appointments/abc/cancel'])(
    'returns 404 for %s',
    async (path) => {
      const { app } = setUp()

      expect((await postForm(app, path, {})).status).toBe(404)
      expect((await app.request(path)).status).toBe(404)
    },
  )
})

describe('the cancel button', () => {
  test('is shown for an upcoming appointment, and names it', async () => {
    const { app, path } = setUp()
    const body = await (await app.request('/appointments')).text()

    expect(body).toContain(`action="${path}"`)
    expect(body).toMatch(/aria-label="Cancel appointment for Ping, [^"]*10:00"/)
  })

  test('is hidden once the appointment is cancelled', async () => {
    const { app, path } = setUp()
    await postForm(app, path, {})

    expect(await (await app.request('/appointments')).text()).not.toContain(`action="${path}"`)
  })

  test('is hidden for a past appointment', async () => {
    const { app, path } = setUp('2020-01-01T10:00')

    expect(await (await app.request('/appointments')).text()).not.toContain(`action="${path}"`)
  })
})

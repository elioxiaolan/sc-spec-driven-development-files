import { describe, expect, test } from 'vitest'
import { formatClinicTime, toClinicTime } from '../src/clinic-time.js'
import { createApp } from '../src/app.js'
import { listAppointments } from '../src/db/appointments.js'
import { openDatabase } from '../src/db/connection.js'
import { createTestApp } from './test-app.js'

describe('GET /appointments', async () => {
  const { app, db } = createTestApp()
  const appointments = listAppointments(db)
  const response = await app.request('/appointments')
  const body = await response.text()
  const cards = body.split('<li class="card">').slice(1)

  test('returns a complete page with its own title and one heading', () => {
    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Appointments | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
  })

  test('shows each appointment with its own details, in time order', () => {
    const times = appointments.map((appointment) => appointment.startsAt)
    expect(times).toEqual([...times].sort())
    expect(cards).toHaveLength(appointments.length)

    appointments.forEach((appointment, index) => {
      expect(cards[index]).toContain(formatClinicTime(appointment.startsAt))
      expect(cards[index]).toContain(
        `<a href="/agents/${appointment.agentId}">${appointment.agentName}</a>`,
      )
      expect(cards[index]).toContain(`<p>${appointment.therapyName}</p>`)
      expect(cards[index]).toContain(appointment.status === 'booked' ? '>Booked<' : '>Cancelled<')
    })
  })

  test('is the current page in the navigation', () => {
    expect(body).toContain('<a href="/appointments" aria-current="page">')
  })

  test('shows a message when there are none', async () => {
    const emptyApp = createApp(openDatabase(':memory:'))

    expect(await (await emptyApp.request('/appointments')).text()).toContain('No appointments yet.')
  })
})

test('there are at least three upcoming sample appointments and one cancelled', () => {
  const appointments = listAppointments(createTestApp().db)
  const now = toClinicTime(new Date())
  const upcoming = appointments.filter((a) => a.status === 'booked' && a.startsAt > now)

  expect(upcoming.length).toBeGreaterThanOrEqual(3)
  expect(appointments.some((a) => a.status === 'cancelled')).toBe(true)
})

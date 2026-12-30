import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { isClinicTime, toClinicTime } from '../clinic-time.js'
import { findAgent, listAgents } from '../db/agents.js'
import {
  bookAppointment,
  cancelAppointment,
  findAppointment,
  hasBookingAt,
  listAppointments,
} from '../db/appointments.js'
import { listTherapies } from '../db/therapies.js'
import {
  type AppointmentErrors,
  AppointmentForm,
  type AppointmentValues,
} from '../views/appointment-form.js'
import { AppointmentList } from '../views/appointment-list.js'
import { readText } from './read-text.js'

export function appointmentRoutes(db: Database) {
  const routes = new Hono()

  const renderForm = (values: AppointmentValues, errors?: AppointmentErrors) => (
    <AppointmentForm
      agents={listAgents(db)}
      therapies={listTherapies(db)}
      values={values}
      errors={errors}
    />
  )

  routes.get('/', (c) =>
    c.html(<AppointmentList appointments={listAppointments(db)} now={toClinicTime(new Date())} />),
  )

  // Links can choose an agent and therapy: /appointments/new?agent=1&therapy=2
  routes.get('/new', (c) => {
    const agent = c.req.query('agent') ?? ''
    const therapy = c.req.query('therapy') ?? ''
    return c.html(renderForm({ agent, therapy, startsAt: '' }))
  })

  routes.post('/', async (c) => {
    const form = await c.req.parseBody()
    const values = {
      agent: readText(form.agent),
      therapy: readText(form.therapy),
      startsAt: readText(form.startsAt),
    }

    const errors = validateAppointment(db, values, toClinicTime(new Date()))
    if (Object.keys(errors).length > 0) return c.html(renderForm(values, errors), 422)

    bookAppointment(db, {
      agentId: Number(values.agent),
      therapyId: Number(values.therapy),
      startsAt: values.startsAt,
    })
    return c.redirect('/appointments', 303)
  })

  routes.post('/:id{[0-9]+}/cancel', (c) => {
    const appointment = findAppointment(db, Number(c.req.param('id')))
    if (!appointment) return c.notFound()

    cancelAppointment(db, appointment.id, toClinicTime(new Date()))
    return c.redirect('/appointments', 303)
  })

  return routes
}

function validateAppointment(
  db: Database,
  { agent, therapy, startsAt }: AppointmentValues,
  now: string,
): AppointmentErrors {
  const errors: AppointmentErrors = {}

  if (!findAgent(db, Number(agent))) errors.agent = 'Choose an agent from the list.'

  if (!listTherapies(db).some(({ id }) => id === Number(therapy))) {
    errors.therapy = 'Choose a therapy from the list.'
  }

  if (!isClinicTime(startsAt)) errors.startsAt = 'Enter a real date and time.'
  else if (!startsAt.endsWith(':00')) errors.startsAt = 'Choose a time on the hour, such as 10:00.'
  else if (startsAt <= now) errors.startsAt = 'Choose a time in the future.'
  else if (hasBookingAt(db, Number(agent), startsAt)) {
    errors.startsAt = 'This agent already has an appointment at that time.'
  }

  return errors
}

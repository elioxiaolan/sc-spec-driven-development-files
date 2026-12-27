import type { Appointment } from '../db/appointments.js'
import { AppointmentCard } from './appointment-card.js'
import { Layout } from './layout.js'

type AppointmentListProps = {
  appointments: Appointment[]
}

export function AppointmentList({ appointments }: AppointmentListProps) {
  return (
    <Layout title="Appointments" currentPath="/appointments">
      <h1>Appointments</h1>
      <p>Each one lasts an hour, whatever the human says.</p>
      <p>
        <a class="button" href="/appointments/new">
          Book an appointment
        </a>
      </p>
      {appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <ul class="card-list">
          {appointments.map((appointment) => (
            <AppointmentCard appointment={appointment} />
          ))}
        </ul>
      )}
    </Layout>
  )
}

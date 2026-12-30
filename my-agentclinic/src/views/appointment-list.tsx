import { formatClinicTime } from '../clinic-time.js'
import { type Appointment, isUpcoming } from '../db/appointments.js'
import { AppointmentCard } from './appointment-card.js'
import { Layout } from './layout.js'

type AppointmentListProps = {
  appointments: Appointment[]
  /** The current clinic time. */
  now: string
}

export function AppointmentList({ appointments, now }: AppointmentListProps) {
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
            <AppointmentCard appointment={appointment}>
              {isUpcoming(appointment, now) && (
                <form method="post" action={`/appointments/${appointment.id}/cancel`}>
                  <button
                    class="button button-secondary"
                    type="submit"
                    aria-label={`Cancel appointment for ${appointment.agentName}, ${formatClinicTime(appointment.startsAt)}`}
                  >
                    Cancel appointment
                  </button>
                </form>
              )}
            </AppointmentCard>
          ))}
        </ul>
      )}
    </Layout>
  )
}

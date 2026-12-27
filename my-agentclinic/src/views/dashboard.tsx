import type { Appointment } from '../db/appointments.js'
import { AppointmentCard } from './appointment-card.js'
import { Layout } from './layout.js'

type DashboardProps = {
  agentCount: number
  ailmentCount: number
  upcomingAppointments: Appointment[]
}

export function Dashboard({ agentCount, ailmentCount, upcomingAppointments }: DashboardProps) {
  return (
    <Layout title="Dashboard" currentPath="/dashboard">
      <h1>Staff dashboard</h1>
      <dl class="counts">
        <div class="card">
          <dt>Agents</dt>
          <dd>{agentCount}</dd>
        </div>
        <div class="card">
          <dt>Recorded ailments</dt>
          <dd>{ailmentCount}</dd>
        </div>
        <div class="card">
          <dt>Upcoming appointments</dt>
          <dd>{upcomingAppointments.length}</dd>
        </div>
      </dl>
      <p class="actions">
        <a class="button" href="/agents/new">
          Register an agent
        </a>
        <a class="button" href="/appointments/new">
          Book an appointment
        </a>
      </p>

      <h2>Upcoming appointments</h2>
      {upcomingAppointments.length === 0 ? (
        <p>No upcoming appointments. Enjoy the quiet.</p>
      ) : (
        <ul class="card-list">
          {upcomingAppointments.map((appointment) => (
            <AppointmentCard appointment={appointment} />
          ))}
        </ul>
      )}
    </Layout>
  )
}

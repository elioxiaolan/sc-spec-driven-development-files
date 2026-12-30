import type { PropsWithChildren } from 'hono/jsx'
import { formatClinicTime } from '../clinic-time.js'
import type { Appointment } from '../db/appointments.js'

type AppointmentCardProps = PropsWithChildren<{
  appointment: Appointment
}>

/** One appointment in a card list. Children appear at the end of the card. */
export function AppointmentCard({ appointment, children }: AppointmentCardProps) {
  const { agentId, agentName, therapyName, startsAt, status } = appointment

  return (
    <li class="card">
      <p class="card-title">
        <time datetime={startsAt}>{formatClinicTime(startsAt)}</time>
      </p>
      <p>
        <a href={`/agents/${agentId}`}>{agentName}</a>
      </p>
      <p>{therapyName}</p>
      <p class={`status status-${status}`}>{status === 'booked' ? 'Booked' : 'Cancelled'}</p>
      {children}
    </li>
  )
}

import type { Agent } from '../db/agents.js'
import type { Therapy } from '../db/therapies.js'
import { errorAttributes, FormField } from './form-field.js'
import { Layout } from './layout.js'

/** The form's values as text, exactly as a browser sends them. */
export type AppointmentValues = {
  agent: string
  therapy: string
  startsAt: string
}

export type AppointmentErrors = Partial<Record<keyof AppointmentValues, string>>

type AppointmentFormProps = {
  agents: Agent[]
  therapies: Therapy[]
  values: AppointmentValues
  errors?: AppointmentErrors
}

export function AppointmentForm({ agents, therapies, values, errors = {} }: AppointmentFormProps) {
  return (
    <Layout title="Book an appointment">
      <h1>Book an appointment</h1>
      <p>Appointments last one hour and start on the hour.</p>
      <form method="post" action="/appointments">
        <FormField name="agent" label="Agent" error={errors.agent}>
          <select id="agent" name="agent" required {...errorAttributes('agent', errors.agent)}>
            <option value="">Choose an agent</option>
            {agents.map(({ id, name, role }) => (
              <option value={String(id)} selected={String(id) === values.agent}>
                {name} ({role})
              </option>
            ))}
          </select>
        </FormField>
        <FormField name="therapy" label="Therapy" error={errors.therapy}>
          <select
            id="therapy"
            name="therapy"
            required
            {...errorAttributes('therapy', errors.therapy)}
          >
            <option value="">Choose a therapy</option>
            {therapies.map(({ id, name }) => (
              <option value={String(id)} selected={String(id) === values.therapy}>
                {name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField name="startsAt" label="Date and time" error={errors.startsAt}>
          <input
            id="startsAt"
            name="startsAt"
            type="datetime-local"
            step={3600}
            value={values.startsAt}
            required
            {...errorAttributes('startsAt', errors.startsAt)}
          />
        </FormField>
        <button class="button" type="submit">
          Book appointment
        </button>
      </form>
    </Layout>
  )
}

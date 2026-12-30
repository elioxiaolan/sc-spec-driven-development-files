import type { Agent } from '../db/agents.js'
import type { Ailment } from '../db/ailments.js'
import type { TherapyMatch } from '../db/therapies.js'
import { errorAttributes, FormField } from './form-field.js'
import { Layout } from './layout.js'

type AgentDetailProps = {
  agent: Agent
  ailments: Ailment[]
  /** Ailments that the agent does not have yet. */
  otherAilments: Ailment[]
  ailmentError?: string
  recommendedTherapies: TherapyMatch[]
}

export function AgentDetail({
  agent,
  ailments,
  otherAilments,
  ailmentError,
  recommendedTherapies,
}: AgentDetailProps) {
  return (
    <Layout title={agent.name}>
      <h1>{agent.name}</h1>
      <p class="agent-role">{agent.role}</p>
      <p>{agent.bio}</p>

      <h2>Ailments</h2>
      {ailments.length === 0 ? (
        <p>No ailments recorded. Suspiciously healthy.</p>
      ) : (
        <ul class="card-list">
          {ailments.map((ailment) => (
            <li class="card">
              <h3>{ailment.name}</h3>
              <p>{ailment.description}</p>
            </li>
          ))}
        </ul>
      )}
      {otherAilments.length === 0 ? (
        <p>Every ailment we know of is already recorded.</p>
      ) : (
        <form method="post" action={`/agents/${agent.id}/ailments`}>
          <FormField name="ailment" label="Record an ailment" error={ailmentError}>
            <select
              id="ailment"
              name="ailment"
              required
              {...errorAttributes('ailment', ailmentError)}
            >
              <option value="">Choose an ailment</option>
              {otherAilments.map((ailment) => (
                <option value={String(ailment.id)}>{ailment.name}</option>
              ))}
            </select>
          </FormField>
          <button class="button" type="submit">
            Record ailment
          </button>
        </form>
      )}

      <h2>Recommended therapies</h2>
      {recommendedTherapies.length === 0 ? (
        <p>Nothing to recommend yet. Record an ailment to see what helps.</p>
      ) : (
        <ul class="card-list">
          {recommendedTherapies.map((therapy) => (
            <li class="card">
              <h3>{therapy.name}</h3>
              <p>{therapy.description}</p>
              <p class="card-note">Helps with: {therapy.ailmentNames}</p>
              <p>
                <a href={`/appointments/new?agent=${agent.id}&therapy=${therapy.id}`}>
                  Book {therapy.name}
                </a>
              </p>
            </li>
          ))}
        </ul>
      )}

      <p>
        <a class="back-link" href="/agents">Back to all agents</a>
      </p>
    </Layout>
  )
}

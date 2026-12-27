import type { Agent } from '../db/agents.js'
import type { Ailment } from '../db/ailments.js'
import { errorAttributes, FormField } from './form-field.js'
import { Layout } from './layout.js'

type AgentDetailProps = {
  agent: Agent
  ailments: Ailment[]
  /** Ailments that the agent does not have yet. */
  otherAilments: Ailment[]
  ailmentError?: string
}

export function AgentDetail({
  agent,
  ailments,
  otherAilments,
  ailmentError,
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

      <p>
        <a class="back-link" href="/agents">Back to all agents</a>
      </p>
    </Layout>
  )
}

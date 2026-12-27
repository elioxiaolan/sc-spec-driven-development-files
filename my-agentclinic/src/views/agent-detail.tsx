import type { Agent } from '../db/agents.js'
import type { Ailment } from '../db/ailments.js'
import { Layout } from './layout.js'

type AgentDetailProps = {
  agent: Agent
  ailments: Ailment[]
}

export function AgentDetail({ agent, ailments }: AgentDetailProps) {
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

      <p>
        <a class="back-link" href="/agents">Back to all agents</a>
      </p>
    </Layout>
  )
}

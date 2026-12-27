import type { Agent } from '../db/agents.js'
import { Layout } from './layout.js'

type AgentListProps = {
  agents: Agent[]
}

export function AgentList({ agents }: AgentListProps) {
  return (
    <Layout title="Agents" currentPath="/agents">
      <h1>Agents</h1>
      <p>The agents currently in our care.</p>
      <p>
        <a class="button" href="/agents/new">
          Register an agent
        </a>
      </p>
      <ul class="card-list">
        {agents.map((agent) => (
          <li class="card">
            <h2>
              <a href={`/agents/${agent.id}`}>{agent.name}</a>
            </h2>
            <p>{agent.role}</p>
          </li>
        ))}
      </ul>
    </Layout>
  )
}

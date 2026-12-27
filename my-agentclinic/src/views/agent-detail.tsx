import type { Agent } from '../db/agents.js'
import { Layout } from './layout.js'

type AgentDetailProps = {
  agent: Agent
}

export function AgentDetail({ agent }: AgentDetailProps) {
  return (
    <Layout title={agent.name}>
      <h1>{agent.name}</h1>
      <p class="agent-role">{agent.role}</p>
      <p>{agent.bio}</p>
      <p>
        <a class="back-link" href="/agents">Back to all agents</a>
      </p>
    </Layout>
  )
}

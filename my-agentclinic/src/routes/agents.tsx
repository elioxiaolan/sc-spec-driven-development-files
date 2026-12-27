import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { findAgent, listAgents } from '../db/agents.js'
import { AgentDetail } from '../views/agent-detail.js'
import { AgentList } from '../views/agent-list.js'

export function agentRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) => c.html(<AgentList agents={listAgents(db)} />))

  // The pattern matches digits only, so /agents/abc reaches the 404 page.
  routes.get('/:id{[0-9]+}', (c) => {
    const agent = findAgent(db, Number(c.req.param('id')))
    return agent ? c.html(<AgentDetail agent={agent} />) : c.notFound()
  })

  return routes
}

import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { type AgentInput, addAgent, findAgent, listAgents } from '../db/agents.js'
import { listAgentAilments } from '../db/ailments.js'
import { AgentDetail } from '../views/agent-detail.js'
import { type AgentErrors, AgentForm } from '../views/agent-form.js'
import { AgentList } from '../views/agent-list.js'
import { readText } from './read-text.js'

export function agentRoutes(db: Database) {
  const routes = new Hono()

  routes.get('/', (c) => c.html(<AgentList agents={listAgents(db)} />))

  routes.get('/new', (c) => c.html(<AgentForm />))

  routes.post('/', async (c) => {
    const form = await c.req.parseBody()
    const values = {
      name: readText(form.name),
      role: readText(form.role),
      bio: readText(form.bio),
    }

    const errors = validateAgent(values)
    if (Object.keys(errors).length > 0) {
      return c.html(<AgentForm values={values} errors={errors} />, 422)
    }

    return c.redirect(`/agents/${addAgent(db, values)}`, 303)
  })

  // The pattern matches digits only, so /agents/abc reaches the 404 page.
  routes.get('/:id{[0-9]+}', (c) => {
    const agent = findAgent(db, Number(c.req.param('id')))
    if (!agent) return c.notFound()

    return c.html(<AgentDetail agent={agent} ailments={listAgentAilments(db, agent.id)} />)
  })

  return routes
}

function validateAgent({ name, role, bio }: AgentInput): AgentErrors {
  const errors: AgentErrors = {}

  if (!name) errors.name = 'Enter a name.'
  else if (name.length > 60) errors.name = 'Use 60 characters or fewer.'

  if (!role) errors.role = 'Enter a role.'
  else if (role.length > 60) errors.role = 'Use 60 characters or fewer.'

  if (!bio) errors.bio = 'Enter a bio.'
  else if (bio.length > 500) errors.bio = 'Use 500 characters or fewer.'

  return errors
}

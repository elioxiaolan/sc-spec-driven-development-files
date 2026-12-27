import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { type Agent, type AgentInput, addAgent, findAgent, listAgents } from '../db/agents.js'
import { listAgentAilments, listAilments, recordAilment } from '../db/ailments.js'
import { listRecommendedTherapies } from '../db/therapies.js'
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

    return c.html(renderAgent(db, agent))
  })

  routes.post('/:id{[0-9]+}/ailments', async (c) => {
    const agent = findAgent(db, Number(c.req.param('id')))
    if (!agent) return c.notFound()

    const form = await c.req.parseBody()
    const ailmentId = Number(readText(form.ailment))

    if (!listAilments(db).some((ailment) => ailment.id === ailmentId)) {
      return c.html(renderAgent(db, agent, 'Choose an ailment from the list.'), 422)
    }
    if (listAgentAilments(db, agent.id).some((ailment) => ailment.id === ailmentId)) {
      return c.html(renderAgent(db, agent, 'This ailment is already recorded.'), 422)
    }

    recordAilment(db, agent.id, ailmentId)
    return c.redirect(`/agents/${agent.id}`, 303)
  })

  return routes
}

function renderAgent(db: Database, agent: Agent, ailmentError?: string) {
  const ailments = listAgentAilments(db, agent.id)
  const recordedIds = ailments.map((ailment) => ailment.id)

  return (
    <AgentDetail
      agent={agent}
      ailments={ailments}
      otherAilments={listAilments(db).filter(({ id }) => !recordedIds.includes(id))}
      ailmentError={ailmentError}
      recommendedTherapies={listRecommendedTherapies(db, agent.id)}
    />
  )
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

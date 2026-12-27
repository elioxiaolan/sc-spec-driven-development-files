import { describe, expect, test } from 'vitest'
import { listAgents } from '../src/db/agents.js'
import { escapeHtml } from './escape-html.js'
import { createTestApp } from './test-app.js'

const { app, db } = createTestApp()
const agents = listAgents(db)

describe('GET /agents', async () => {
  const response = await app.request('/agents')
  const body = await response.text()

  test('returns a complete page with its own title and one heading', () => {
    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Agents | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
  })

  test.each(agents)('shows $name with a role and a link', ({ id, name, role }) => {
    expect(body).toContain(`<a href="/agents/${id}">${escapeHtml(name)}</a>`)
    expect(body).toContain(escapeHtml(role))
  })

  test('is the current page in the navigation', () => {
    expect(body).toContain('<a href="/agents" aria-current="page">')
  })
})

describe('GET /agents/:id', () => {
  test.each(agents)('shows the name, role, and bio of $name', async (agent) => {
    const response = await app.request(`/agents/${agent.id}`)
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain(`<title>${escapeHtml(agent.name)} | AgentClinic</title>`)
    expect(body.match(/<h1/g)).toHaveLength(1)
    expect(body).toContain(`<h1>${escapeHtml(agent.name)}</h1>`)
    expect(body).toContain(escapeHtml(agent.role))
    expect(body).toContain(escapeHtml(agent.bio))
    expect(body).toContain('<a href="/agents">Back to all agents</a>')
  })
})

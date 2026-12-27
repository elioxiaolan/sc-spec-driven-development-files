import { describe, expect, test } from 'vitest'
import { addAgent, listAgents } from '../src/db/agents.js'
import { listAgentAilments, listAilments } from '../src/db/ailments.js'
import { escapeHtml } from './escape-html.js'
import { createTestApp } from './test-app.js'

describe("an agent's ailments", () => {
  const { app, db } = createTestApp()

  test.each(listAgents(db))('$name has only its own ailments', async ({ id }) => {
    const body = await (await app.request(`/agents/${id}`)).text()
    const own = listAgentAilments(db, id).map((ailment) => ailment.name)

    for (const { name } of listAilments(db)) {
      expect(body.includes(`<h3>${escapeHtml(name)}</h3>`)).toBe(own.includes(name))
    }
  })

  test('are recorded for at least three sample agents, but not all', () => {
    const counts = listAgents(db).map(({ id }) => listAgentAilments(db, id).length)

    expect(counts.filter((count) => count > 0).length).toBeGreaterThanOrEqual(3)
    expect(counts).toContain(0)
  })

  test('are replaced by a message when there are none', async () => {
    const id = addAgent(db, { name: 'Ping', role: 'Role', bio: 'Bio' })
    const body = await (await app.request(`/agents/${id}`)).text()

    expect(body).toContain('No ailments recorded.')
  })
})

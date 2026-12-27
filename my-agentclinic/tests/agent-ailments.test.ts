import { describe, expect, test } from 'vitest'
import { addAgent, listAgents } from '../src/db/agents.js'
import { listAgentAilments, listAilments } from '../src/db/ailments.js'
import { escapeHtml } from './escape-html.js'
import { createTestApp, postForm } from './test-app.js'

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

describe('POST /agents/:id/ailments', () => {
  function setUp() {
    const { app, db } = createTestApp()
    const id = addAgent(db, { name: 'Ping', role: 'Role', bio: 'Bio' })
    return { app, db, id, path: `/agents/${id}/ailments`, ailment: listAilments(db)[0] }
  }

  test('records the ailment and redirects to the agent', async () => {
    const { app, db, id, path, ailment } = setUp()
    const response = await postForm(app, path, { ailment: String(ailment.id) })

    expect(response.status).toBe(303)
    expect(response.headers.get('location')).toBe(`/agents/${id}`)
    expect(listAgentAilments(db, id)).toEqual([ailment])
  })

  test.each(['', '9999', 'abc'])('rejects unknown ailment "%s"', async (value) => {
    const { app, db, id, path } = setUp()
    const response = await postForm(app, path, { ailment: value })
    const body = await response.text()

    expect(response.status).toBe(422)
    expect(body).toContain('id="ailment-error">Choose an ailment from the list.</p>')
    expect(body).toContain('aria-describedby="ailment-error"')
    expect(listAgentAilments(db, id)).toEqual([])
  })

  test('rejects an ailment that is already recorded', async () => {
    const { app, db, id, path, ailment } = setUp()
    await postForm(app, path, { ailment: String(ailment.id) })
    const response = await postForm(app, path, { ailment: String(ailment.id) })

    expect(response.status).toBe(422)
    expect(await response.text()).toContain('This ailment is already recorded.')
    expect(listAgentAilments(db, id)).toEqual([ailment])
  })

  test('offers only ailments that are not recorded, and hides the form at the end', async () => {
    const { app, db, id, path, ailment } = setUp()
    const option = `<option value="${ailment.id}">`
    expect(await (await app.request(`/agents/${id}`)).text()).toContain(option)

    await postForm(app, path, { ailment: String(ailment.id) })
    expect(await (await app.request(`/agents/${id}`)).text()).not.toContain(option)

    for (const other of listAilments(db).slice(1)) {
      await postForm(app, path, { ailment: String(other.id) })
    }
    expect(await (await app.request(`/agents/${id}`)).text()).not.toContain('<form')
  })

  test('returns 404 for an unknown agent', async () => {
    const { app, ailment } = setUp()

    expect((await postForm(app, '/agents/9999/ailments', { ailment: String(ailment.id) })).status).toBe(404)
  })
})

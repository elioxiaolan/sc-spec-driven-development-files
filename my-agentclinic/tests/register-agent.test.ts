import { describe, expect, test } from 'vitest'
import { findAgent, listAgents } from '../src/db/agents.js'
import { createTestApp, postForm } from './test-app.js'

const valid = { name: 'Ping', role: 'Status checker', bio: 'Is it up? Is it up now?' }

describe('GET /agents/new', () => {
  test('shows the form', async () => {
    const { app } = createTestApp()
    const response = await app.request('/agents/new')
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Register an agent | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
    expect(body).toContain('<form method="post" action="/agents">')
    expect(body).not.toContain('form-error')
  })

  test('is linked from the agent list', async () => {
    const { app } = createTestApp()

    expect(await (await app.request('/agents')).text()).toContain('href="/agents/new"')
  })
})

describe('POST /agents', () => {
  test('adds a trimmed agent and redirects to its page', async () => {
    const { app, db } = createTestApp()
    const before = listAgents(db).length

    const response = await postForm(app, '/agents', { ...valid, name: '  Ping  ' })
    const location = response.headers.get('location') ?? ''
    const id = Number(location.split('/').pop())

    expect(response.status).toBe(303)
    expect(location).toBe(`/agents/${id}`)
    expect(listAgents(db)).toHaveLength(before + 1)
    expect(findAgent(db, id)).toEqual({ id, ...valid })
  })

  test('accepts text at the limits', async () => {
    const { app } = createTestApp()
    const longest = {
      name: 'n'.repeat(60),
      role: 'r'.repeat(60),
      // A browser sends this line break as two characters.
      bio: `${'b'.repeat(498)}\r\nb`,
    }

    expect((await postForm(app, '/agents', longest)).status).toBe(303)
  })

  test.each([
    ['name', '', 'Enter a name.'],
    ['name', '   ', 'Enter a name.'],
    ['name', 'n'.repeat(61), 'Use 60 characters or fewer.'],
    ['role', '', 'Enter a role.'],
    ['role', 'r'.repeat(61), 'Use 60 characters or fewer.'],
    ['bio', '', 'Enter a bio.'],
    ['bio', 'b'.repeat(501), 'Use 500 characters or fewer.'],
  ])('rejects %s "%s"', async (field, value, message) => {
    const { app, db } = createTestApp()
    const before = listAgents(db)

    const response = await postForm(app, '/agents', { ...valid, [field]: value })
    const body = await response.text()

    expect(response.status).toBe(422)
    expect(body).toContain(`<p class="form-error" id="${field}-error">${message}</p>`)
    expect(body.match(/form-error/g)).toHaveLength(1)
    expect(body).toContain(`aria-describedby="${field}-error"`)
    expect(listAgents(db)).toEqual(before)
  })

  test('reports every missing field at once', async () => {
    const { app } = createTestApp()
    const body = await (await postForm(app, '/agents', {})).text()

    expect(body.match(/form-error/g)).toHaveLength(3)
  })

  test('keeps and escapes what was entered', async () => {
    const { app } = createTestApp()
    const body = await (
      await postForm(app, '/agents', { name: '', role: '"><b>', bio: '</textarea><b>' })
    ).text()

    expect(body).toContain('value="&quot;&gt;&lt;b&gt;"')
    expect(body).toContain('&lt;/textarea&gt;&lt;b&gt;</textarea>')
    expect(body).not.toContain('<b>')
  })
})

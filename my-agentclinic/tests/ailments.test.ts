import { describe, expect, test } from 'vitest'
import { listAilments } from '../src/db/ailments.js'
import { escapeHtml } from './escape-html.js'
import { createTestApp } from './test-app.js'

const { app, db } = createTestApp()

describe('GET /ailments', async () => {
  const response = await app.request('/ailments')
  const body = await response.text()

  test('returns a complete page with its own title and one heading', () => {
    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Ailments | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
  })

  test.each(listAilments(db))('shows $name with its description', ({ name, description }) => {
    expect(body).toContain(escapeHtml(name))
    expect(body).toContain(escapeHtml(description))
  })
})

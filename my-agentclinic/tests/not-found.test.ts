import { describe, expect, test } from 'vitest'
import { createTestApp } from './test-app.js'

const { app } = createTestApp()

describe('404 page', () => {
  test.each(['/agents/9999', '/agents/abc', '/nowhere'])('is shown for %s', async (path) => {
    const response = await app.request(path)
    const body = await response.text()
    const main = body.match(/<main>(.*)<\/main>/s)?.[1]

    expect(response.status).toBe(404)
    expect(response.headers.get('content-type')).toContain('text/html')
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Page not found | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
    expect(body).not.toContain('aria-current')
    expect(main).toContain('<a href="/">')
    expect(main).toContain('<a href="/agents">')
  })
})

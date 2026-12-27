import { expect, test } from 'vitest'
import { app } from '../src/app.js'

test('GET / returns the home page', async () => {
  const response = await app.request('/')
  const body = await response.text()

  expect(response.status).toBe(200)
  expect(response.headers.get('content-type')).toContain('text/html')
  expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
  expect(body).toContain('<title>AgentClinic</title>')
  expect(body).toContain('<h1>AgentClinic</h1>')
  expect(body).toContain('Relief for AI agents from their humans.')
  expect(body).toContain('<header>')
  expect(body).toContain('<main>')
  expect(body).toContain('<footer>')
  expect(body).toContain('<link rel="stylesheet" href="/styles.css"/>')
})

test('GET /styles.css returns the stylesheet', async () => {
  const response = await app.request('/styles.css')

  expect(response.status).toBe(200)
  expect(response.headers.get('content-type')).toContain('text/css')
})

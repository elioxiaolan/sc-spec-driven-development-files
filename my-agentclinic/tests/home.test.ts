import { describe, expect, test } from 'vitest'
import { createTestApp } from './test-app.js'

const { app } = createTestApp()

describe('GET /', async () => {
  const response = await app.request('/')
  const body = await response.text()

  test('returns an HTML page', () => {
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toContain('text/html')
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
  })

  test('sets the language, character set, viewport, and title', () => {
    expect(body).toContain('<html lang="en">')
    expect(body).toContain('<meta charset="utf-8"/>')
    expect(body).toContain(
      '<meta name="viewport" content="width=device-width, initial-scale=1"/>',
    )
    expect(body).toContain('<title>AgentClinic</title>')
  })

  test('shows one heading and the tagline inside main', () => {
    const main = body.match(/<main>(.*)<\/main>/s)?.[1]

    expect(main).toContain('<h1>AgentClinic</h1>')
    expect(main).toContain('Relief for AI agents from their humans.')
    expect(body.match(/<h1/g)).toHaveLength(1)
  })

  test('places the header, main, and footer in order', () => {
    expect(body).toMatch(/<header>.*<\/header><main>.*<\/main><footer>.*<\/footer>/s)
  })

  test('is the current page in the navigation', () => {
    expect(body).toContain('<a href="/" aria-current="page">')
  })

  test('links to the stylesheet', () => {
    expect(body).toContain('<link rel="stylesheet" href="/styles.css"/>')
  })
})

describe('GET /styles.css', async () => {
  const response = await app.request('/styles.css')
  const css = await response.text()

  test('returns the stylesheet', () => {
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toContain('text/css')
  })

  test('adapts to tablet and desktop widths', () => {
    expect(css).toContain('@media (min-width: 40rem)')
    expect(css).toContain('@media (min-width: 64rem)')
  })
})

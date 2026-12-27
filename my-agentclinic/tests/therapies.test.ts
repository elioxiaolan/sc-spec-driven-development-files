import { describe, expect, test } from 'vitest'
import { listTherapies } from '../src/db/therapies.js'
import { escapeHtml } from './escape-html.js'
import { createTestApp } from './test-app.js'

const { app, db } = createTestApp()

describe('GET /therapies', async () => {
  const response = await app.request('/therapies')
  const body = await response.text()

  test('returns a complete page with its own title and one heading', () => {
    expect(response.status).toBe(200)
    expect(body.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(body).toContain('<title>Therapies | AgentClinic</title>')
    expect(body.match(/<h1/g)).toHaveLength(1)
  })

  test.each(listTherapies(db))('shows $name with its description', ({ name, description }) => {
    expect(body).toContain(`<h2>${escapeHtml(name)}</h2><p>${escapeHtml(description)}</p>`)
  })

  test('is the current page in the navigation', () => {
    expect(body).toContain('<a href="/therapies" aria-current="page">')
  })
})

test('there are at least five sample therapies, and every ailment has one', () => {
  const untreated = db
    .prepare('SELECT name FROM ailments WHERE id NOT IN (SELECT ailment_id FROM ailment_therapies)')
    .all()

  expect(listTherapies(db).length).toBeGreaterThanOrEqual(5)
  expect(untreated).toEqual([])
})

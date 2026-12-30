import { describe, expect, test } from 'vitest'
import { addAgent } from '../src/db/agents.js'
import { listAilments, recordAilment } from '../src/db/ailments.js'
import { listTherapies } from '../src/db/therapies.js'
import { escapeHtml } from './escape-html.js'
import { createTestApp } from './test-app.js'

/** Creates an agent with the named sample ailments and returns its page. */
async function readAgentPage(ailmentNames: string[]) {
  const { app, db } = createTestApp()
  const id = addAgent(db, { name: 'Ping', role: 'Role', bio: 'Bio' })
  for (const { id: ailmentId, name } of listAilments(db)) {
    if (ailmentNames.includes(name)) recordAilment(db, id, ailmentId)
  }
  const body = await (await app.request(`/agents/${id}`)).text()
  const section = body.split('<h2>Recommended therapies</h2>')[1]
  return { section, headings: [...section.matchAll(/<h3>(.*?)<\/h3>/g)].map((match) => match[1]) }
}

describe('recommended therapies', () => {
  test('match the ailment', async () => {
    const { headings } = await readAgentPage(['Phantom file syndrome'])

    expect(headings).toEqual(['Attachment counseling'])
  })

  test('appear once when they help with two ailments, and name both', async () => {
    const { headings, section } = await readAgentPage(['Context overload', 'Prompt whiplash'])

    expect(headings).toEqual(['Context fasting', 'Single-prompt retreat'])
    expect(section).toContain('Helps with: Context overload, Prompt whiplash</p>')
  })

  test('link to the booking form with both choices made', async () => {
    const { app, db } = createTestApp()
    const id = addAgent(db, { name: 'Ping', role: 'Role', bio: 'Bio' })
    const ailment = listAilments(db).find(({ name }) => name === 'Phantom file syndrome')!
    const therapy = listTherapies(db).find(({ name }) => name === 'Attachment counseling')!
    recordAilment(db, id, ailment.id)

    const page = await (await app.request(`/agents/${id}`)).text()
    expect(page).toContain(`href="/appointments/new?agent=${id}&amp;therapy=${therapy.id}"`)

    const form = await (await app.request(`/appointments/new?agent=${id}&therapy=${therapy.id}`)).text()
    expect(form.match(/ selected=""/g)).toHaveLength(2)
    expect(form).toContain(`<option value="${id}" selected="">Ping`)
    expect(form).toContain(`<option value="${therapy.id}" selected="">Attachment counseling`)
  })

  test("name only the agent's own ailments", async () => {
    const { section } = await readAgentPage(['Prompt whiplash'])

    expect(section).toContain('Helps with: Prompt whiplash</p>')
    expect(section).not.toContain('Context overload')
  })

  test('are replaced by a message when there are none', async () => {
    const { headings, section } = await readAgentPage([])

    expect(headings).toEqual([])
    expect(section).toContain('Nothing to recommend yet.')
  })
})

describe('links between ailments and therapies', async () => {
  const { app, db } = createTestApp()
  const links = db
    .prepare<[], { ailment: string; therapy: string }>(
      `SELECT ailments.name AS ailment, therapies.name AS therapy
       FROM ailment_therapies
       JOIN ailments ON ailments.id = ailment_id
       JOIN therapies ON therapies.id = therapy_id`,
    )
    .all()
  const ailmentsPage = await (await app.request('/ailments')).text()
  const therapiesPage = await (await app.request('/therapies')).text()
  const findCard = (page: string, name: string) =>
    page.split('<li class="card">').find((card) => card.startsWith(`<h2>${escapeHtml(name)}</h2>`))

  test.each(listAilments(db))('$name shows only its own therapies', ({ name }) => {
    for (const therapy of listTherapies(db)) {
      const linked = links.some((link) => link.ailment === name && link.therapy === therapy.name)
      expect(findCard(ailmentsPage, name)?.includes(escapeHtml(therapy.name))).toBe(linked)
    }
  })

  test.each(listTherapies(db))('$name shows only its own ailments', ({ name }) => {
    for (const ailment of listAilments(db)) {
      const linked = links.some((link) => link.therapy === name && link.ailment === ailment.name)
      expect(findCard(therapiesPage, name)?.includes(escapeHtml(ailment.name))).toBe(linked)
    }
  })
})

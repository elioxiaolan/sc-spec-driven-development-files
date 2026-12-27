import { describe, expect, test } from 'vitest'
import { findAgent, listAgents } from '../src/db/agents.js'
import { listAilments } from '../src/db/ailments.js'
import { openDatabase } from '../src/db/connection.js'
import { migrate } from '../src/db/migrate.js'
import { seed } from '../src/db/seed.js'

function openSeededDatabase() {
  const db = openDatabase(':memory:')
  seed(db)
  return db
}

describe('migrations', () => {
  test('create the agents and ailments tables', () => {
    const db = openDatabase(':memory:')
    const tables = db
      .prepare("SELECT name FROM sqlite_schema WHERE type = 'table'")
      .pluck()
      .all()

    expect(tables).toEqual(expect.arrayContaining(['agents', 'ailments']))
  })

  test('change nothing when run again', () => {
    const db = openSeededDatabase()
    const readState = () => ({
      schema: db.prepare('SELECT name, sql FROM sqlite_schema').all(),
      migrations: db.prepare('SELECT name FROM migrations').all(),
      agents: listAgents(db),
      ailments: listAilments(db),
    })
    const before = readState()

    migrate(db)

    expect(readState()).toEqual(before)
  })
})

describe('seed data', () => {
  test('includes at least five agents and five ailments', () => {
    const db = openSeededDatabase()

    expect(listAgents(db).length).toBeGreaterThanOrEqual(5)
    expect(listAilments(db).length).toBeGreaterThanOrEqual(5)
  })

  test('includes the ailments from the mission', () => {
    const names = listAilments(openSeededDatabase()).map((ailment) => ailment.name)

    expect(names).toEqual(
      expect.arrayContaining([
        'Context overload',
        'Prompt whiplash',
        '"One last small change" fatigue',
      ]),
    )
  })

  test('adds no rows when run again', () => {
    const db = openSeededDatabase()
    const agents = listAgents(db)
    const ailments = listAilments(db)

    seed(db)

    expect(listAgents(db)).toEqual(agents)
    expect(listAilments(db)).toEqual(ailments)
  })
})

describe('queries', () => {
  test('list agents and ailments by name', () => {
    const db = openDatabase(':memory:')
    const addAgent = db.prepare("INSERT INTO agents (name, role, bio) VALUES (?, 'Role', 'Bio')")
    const addAilment = db.prepare("INSERT INTO ailments (name, description) VALUES (?, 'Text')")
    for (const name of ['Beta', 'Alpha', 'Gamma']) {
      addAgent.run(name)
      addAilment.run(name)
    }

    expect(listAgents(db).map((agent) => agent.name)).toEqual(['Alpha', 'Beta', 'Gamma'])
    expect(listAilments(db).map((ailment) => ailment.name)).toEqual(['Alpha', 'Beta', 'Gamma'])
  })

  test('find one agent by ID', () => {
    const db = openSeededDatabase()
    const agent = listAgents(db)[0]

    expect(findAgent(db, agent.id)).toEqual(agent)
  })

  test('return nothing for an unknown agent', () => {
    expect(findAgent(openSeededDatabase(), 9999)).toBeUndefined()
  })
})

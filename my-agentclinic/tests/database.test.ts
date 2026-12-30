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

  test('adds no rows and keeps edits when run again', () => {
    const db = openSeededDatabase()
    db.exec("UPDATE agents SET bio = 'Edited'")
    db.exec("UPDATE ailments SET description = 'Edited'")
    db.exec("UPDATE therapies SET description = 'Edited'")
    db.exec("UPDATE appointments SET status = 'cancelled'")
    const tables = ['agents', 'ailments', 'agent_ailments', 'therapies', 'ailment_therapies', 'appointments']
    const readTables = () => tables.map((table) => db.prepare(`SELECT * FROM ${table}`).all())
    const before = readTables()

    seed(db)

    expect(readTables()).toEqual(before)
  })

  test('can be completed after a failed attempt', () => {
    const db = openDatabase(':memory:')
    // Make the third agent fail, then remove the cause.
    db.exec(`
      CREATE TRIGGER fail_third_agent BEFORE INSERT ON agents
      WHEN (SELECT COUNT(*) FROM agents) = 2
      BEGIN SELECT RAISE(ABORT, 'Test failure'); END
    `)
    expect(() => seed(db)).toThrow('Test failure')
    db.exec('DROP TRIGGER fail_third_agent')

    seed(db)

    expect(listAgents(db)).toEqual(listAgents(openSeededDatabase()))
  })
})

describe('foreign keys', () => {
  test.each([
    'INSERT INTO agent_ailments VALUES (9999, 1)',
    'INSERT INTO agent_ailments VALUES (1, 9999)',
    'INSERT INTO ailment_therapies VALUES (9999, 1)',
    'INSERT INTO ailment_therapies VALUES (1, 9999)',
    "INSERT INTO appointments VALUES (NULL, 9999, 1, '2027-01-04T10:00', 'booked')",
    "INSERT INTO appointments VALUES (NULL, 1, 9999, '2027-01-04T10:00', 'booked')",
  ])('reject %s', (sql) => {
    expect(() => openSeededDatabase().exec(sql)).toThrow('FOREIGN KEY')
  })
})

describe('queries', () => {
  test('list agents and ailments by name, ignoring case', () => {
    const db = openDatabase(':memory:')
    const addAgent = db.prepare("INSERT INTO agents (name, role, bio) VALUES (?, 'Role', 'Bio')")
    const addAilment = db.prepare("INSERT INTO ailments (name, description) VALUES (?, 'Text')")
    for (const name of ['Beta', 'alpha', 'Gamma']) {
      addAgent.run(name)
      addAilment.run(name)
    }

    expect(listAgents(db).map((agent) => agent.name)).toEqual(['alpha', 'Beta', 'Gamma'])
    expect(listAilments(db).map((ailment) => ailment.name)).toEqual(['alpha', 'Beta', 'Gamma'])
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

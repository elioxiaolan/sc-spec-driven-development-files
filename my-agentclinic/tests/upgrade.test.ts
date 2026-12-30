import { readFileSync } from 'node:fs'
import SQLite from 'better-sqlite3'
import { expect, test } from 'vitest'
import { listAgents } from '../src/db/agents.js'
import { listAgentAilments, listAilments } from '../src/db/ailments.js'
import { listAppointments } from '../src/db/appointments.js'
import { migrate } from '../src/db/migrate.js'
import { seed } from '../src/db/seed.js'
import { listRecommendedTherapies, listTherapies } from '../src/db/therapies.js'

const firstMigration = '001_create_agents_and_ailments.sql'

test('a phase 2 database keeps its data and gains the new samples', () => {
  const db = new SQLite(':memory:')
  db.pragma('foreign_keys = ON')
  db.exec(readFileSync(`./src/db/migrations/${firstMigration}`, 'utf8'))
  db.exec(`
    CREATE TABLE migrations (name TEXT PRIMARY KEY);
    INSERT INTO migrations VALUES ('${firstMigration}');
    INSERT INTO agents VALUES (7, 'Patch', 'Role', 'Edited'), (8, 'Patch', 'Role', 'Same name');
    INSERT INTO ailments VALUES (3, 'Context overload', 'Edited');
  `)
  const agents = listAgents(db)
  const ailments = listAilments(db)

  migrate(db)
  seed(db)

  expect(listAgents(db)).toEqual(agents)
  expect(listAilments(db)).toEqual(ailments)
  // Sample links go to the first agent with a matching name.
  expect(listAgentAilments(db, 7).map((ailment) => ailment.id)).toEqual([3])
  expect(listAgentAilments(db, 8)).toEqual([])
  expect(listTherapies(db).length).toBeGreaterThanOrEqual(5)
  expect(listRecommendedTherapies(db, 7).length).toBeGreaterThan(0)
  expect(listAppointments(db).map((appointment) => appointment.agentId)).toEqual([7])
})

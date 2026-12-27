import { mkdirSync } from 'node:fs'
import { serve } from '@hono/node-server'
import { createApp } from './app.js'
import { openDatabase } from './db/connection.js'
import { seed } from './db/seed.js'

const port = Number(process.env.PORT ?? 3000)

mkdirSync('./data', { recursive: true })
const db = openDatabase('./data/agentclinic.db')
seed(db)

serve({ fetch: createApp(db).fetch, port }, (info) => {
  console.log(`AgentClinic is running at http://localhost:${info.port}`)
})

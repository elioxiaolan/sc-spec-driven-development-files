import { serveStatic } from '@hono/node-server/serve-static'
import type { Database } from 'better-sqlite3'
import { Hono } from 'hono'
import { agentRoutes } from './routes/agents.js'
import { ailmentRoutes } from './routes/ailments.js'
import { appointmentRoutes } from './routes/appointments.js'
import { dashboardRoutes } from './routes/dashboard.js'
import { therapyRoutes } from './routes/therapies.js'
import { Home } from './views/home.js'
import { NotFound } from './views/not-found.js'

export function createApp(db: Database) {
  const app = new Hono()

  app.get('/styles.css', serveStatic({ path: './public/styles.css' }))

  app.get('/', (c) => c.html(<Home />))
  app.route('/agents', agentRoutes(db))
  app.route('/ailments', ailmentRoutes(db))
  app.route('/therapies', therapyRoutes(db))
  app.route('/appointments', appointmentRoutes(db))
  app.route('/dashboard', dashboardRoutes(db))

  app.notFound((c) => c.html(<NotFound />, 404))

  return app
}

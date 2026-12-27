import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { html } from 'hono/html'
import { Home } from './views/home.js'

export const app = new Hono()

app.get('/styles.css', serveStatic({ path: './public/styles.css' }))

// Hono JSX does not add a doctype, so we add it here.
app.get('/', (c) => c.html(html`<!DOCTYPE html>${<Home />}`))

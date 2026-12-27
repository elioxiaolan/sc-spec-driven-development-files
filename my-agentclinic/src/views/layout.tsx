import { html } from 'hono/html'
import type { PropsWithChildren } from 'hono/jsx'
import { Footer } from './footer.js'
import { Header } from './header.js'
import { Main } from './main.js'

type LayoutProps = PropsWithChildren<{
  title?: string
  /** The page's path, if the navigation links to it. */
  currentPath?: string
}>

export function Layout({ title, currentPath, children }: LayoutProps) {
  // Hono JSX does not add a doctype, so we add it here.
  return html`<!DOCTYPE html>${(
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title ? `${title} | AgentClinic` : 'AgentClinic'}</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <Header currentPath={currentPath} />
        <Main>{children}</Main>
        <Footer />
      </body>
    </html>
  )}`
}

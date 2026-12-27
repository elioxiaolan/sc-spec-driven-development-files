import { describe, expect, test } from 'vitest'
import { Footer } from '../src/views/footer.js'
import { Header } from '../src/views/header.js'
import { Layout } from '../src/views/layout.js'
import { Main } from '../src/views/main.js'

describe('Header', () => {
  test('shows the site name without using a heading', () => {
    const output = String(<Header />)

    expect(output).toMatch(/^<header>.*AgentClinic.*<\/header>$/s)
    // Each page supplies its own <h1>, so the header must not add one.
    expect(output).not.toContain('<h1')
  })

  test('links to each main page', () => {
    const output = String(<Header />)

    expect(output).toContain('<nav')
    expect(output).toContain('<a href="/">Home</a>')
    expect(output).toContain('<a href="/agents">Agents</a>')
    expect(output).toContain('<a href="/ailments">Ailments</a>')
    expect(output).toContain('<a href="/therapies">Therapies</a>')
    expect(output).toContain('<a href="/appointments">Appointments</a>')
    expect(output).toContain('<a href="/dashboard">Dashboard</a>')
  })

  test.each(['/', '/agents', '/ailments', '/therapies', '/appointments', '/dashboard'])(
    'marks only %s as the current page',
    (path) => {
      const output = String(<Header currentPath={path} />)

      expect(output).toContain(`<a href="${path}" aria-current="page">`)
      expect(output.match(/aria-current/g)).toHaveLength(1)
    },
  )
})

describe('Main', () => {
  test('wraps its children', () => {
    const output = String(<Main><p>Test content</p></Main>)

    expect(output).toBe('<main><p>Test content</p></main>')
  })
})

describe('Footer', () => {
  test('says that the clinic is fictional', () => {
    const output = String(<Footer />)

    expect(output).toMatch(/^<footer>.*fictional clinic.*<\/footer>$/s)
  })
})

describe('Layout', () => {
  const output = String(
    <Layout>
      <h1>Test page</h1>
      <p>Test content</p>
    </Layout>,
  )

  test('puts all page content inside main', () => {
    expect(output).toContain('<main><h1>Test page</h1><p>Test content</p></main>')
  })

  test('uses each subcomponent once', () => {
    expect(output.split(String(<Header />))).toHaveLength(2)
    expect(output.match(/<main>/g)).toHaveLength(1)
    expect(output.split(String(<Footer />))).toHaveLength(2)
  })

  test('adds the site name to a page title', () => {
    const titled = String(<Layout title="Agents">Test</Layout>)

    expect(titled).toContain('<title>Agents | AgentClinic</title>')
    expect(output).toContain('<title>AgentClinic</title>')
  })
})

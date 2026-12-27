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
})

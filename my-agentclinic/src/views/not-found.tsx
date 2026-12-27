import { Layout } from './layout.js'

export function NotFound() {
  return (
    <Layout title="Page not found">
      <h1>Page not found</h1>
      <p>We checked the waiting room, but whatever you asked for is not here.</p>
      <p>
        Go to the <a href="/">home page</a> or see <a href="/agents">all agents</a>.
      </p>
    </Layout>
  )
}

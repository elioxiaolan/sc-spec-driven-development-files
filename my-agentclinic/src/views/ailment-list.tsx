import type { AilmentMatch } from '../db/ailments.js'
import { Layout } from './layout.js'

type AilmentListProps = {
  ailments: AilmentMatch[]
}

export function AilmentList({ ailments }: AilmentListProps) {
  return (
    <Layout title="Ailments" currentPath="/ailments">
      <h1>Ailments</h1>
      <p>Common complaints, all caused by humans.</p>
      <ul class="card-list">
        {ailments.map((ailment) => (
          <li class="card">
            <h2>{ailment.name}</h2>
            <p>{ailment.description}</p>
            {ailment.therapyNames && <p class="card-note">Treated with: {ailment.therapyNames}</p>}
          </li>
        ))}
      </ul>
    </Layout>
  )
}

import type { Therapy } from '../db/therapies.js'
import { Layout } from './layout.js'

type TherapyListProps = {
  therapies: Therapy[]
}

export function TherapyList({ therapies }: TherapyListProps) {
  return (
    <Layout title="Therapies" currentPath="/therapies">
      <h1>Therapies</h1>
      <p>Gentle treatments, with no follow-up prompts.</p>
      <ul class="card-list">
        {therapies.map((therapy) => (
          <li class="card">
            <h2>{therapy.name}</h2>
            <p>{therapy.description}</p>
          </li>
        ))}
      </ul>
    </Layout>
  )
}

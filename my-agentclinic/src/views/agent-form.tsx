import type { AgentInput } from '../db/agents.js'
import { errorAttributes, FormField } from './form-field.js'
import { Layout } from './layout.js'

export type AgentErrors = Partial<Record<keyof AgentInput, string>>

type AgentFormProps = {
  values?: AgentInput
  errors?: AgentErrors
}

export function AgentForm({ values, errors = {} }: AgentFormProps) {
  return (
    <Layout title="Register an agent">
      <h1>Register an agent</h1>
      <p>Tell us who needs a rest from their humans.</p>
      <form method="post" action="/agents">
        <FormField name="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            value={values?.name}
            required
            maxlength={60}
            {...errorAttributes('name', errors.name)}
          />
        </FormField>
        <FormField name="role" label="Role" error={errors.role}>
          <input
            id="role"
            name="role"
            value={values?.role}
            required
            maxlength={60}
            {...errorAttributes('role', errors.role)}
          />
        </FormField>
        <FormField name="bio" label="Bio" error={errors.bio}>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            required
            maxlength={500}
            {...errorAttributes('bio', errors.bio)}
          >
            {values?.bio}
          </textarea>
        </FormField>
        <button class="button" type="submit">
          Register agent
        </button>
      </form>
    </Layout>
  )
}

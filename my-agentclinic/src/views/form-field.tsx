import type { PropsWithChildren } from 'hono/jsx'

type FormFieldProps = PropsWithChildren<{
  /** The control's name, which must also be its ID. */
  name: string
  label: string
  error?: string
}>

/** A label, its control, and an error message when there is one. */
export function FormField({ name, label, error, children }: FormFieldProps) {
  return (
    <div class="form-field">
      <label for={name}>{label}</label>
      {children}
      {error && (
        <p class="form-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

/** Attributes that connect a control to its error message. */
export function errorAttributes(name: string, error?: string) {
  return error ? { 'aria-invalid': 'true' as const, 'aria-describedby': `${name}-error` } : {}
}

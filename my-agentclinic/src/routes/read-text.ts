/** Returns a trimmed form value, or an empty string if it is missing or a file. */
export function readText(value: unknown): string {
  if (typeof value !== 'string') return ''
  // Browsers send line breaks as two characters but count them as one.
  return value.replaceAll('\r\n', '\n').trim()
}

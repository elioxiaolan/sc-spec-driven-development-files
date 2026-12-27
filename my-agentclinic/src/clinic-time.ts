// Clinic times are text without a time zone, such as 2027-01-04T10:00.
// They sort correctly, and match what <input type="datetime-local"> sends.

/** Converts a date to clinic time, using the server's clock and time zone. */
export function toClinicTime(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  const day = [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-')
  return `${day}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

// Reading and formatting in UTC shows the time as written, in any time zone.
const formatter = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
})

/** Formats a clinic time for people, such as "Mon, 4 Jan 2027, 10:00". */
export function formatClinicTime(time: string): string {
  return formatter.format(new Date(`${time}Z`))
}

/** Checks for a complete, real date and time. For example, 30 February fails. */
export function isClinicTime(text: string): boolean {
  const date = new Date(`${text}Z`)
  // Impossible dates become invalid or roll over, so they no longer match.
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 16) === text
}

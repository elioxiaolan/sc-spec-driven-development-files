import { expect, test } from 'vitest'
import { formatClinicTime, toClinicTime } from '../src/clinic-time.js'

test('a date becomes sortable local text', () => {
  expect(toClinicTime(new Date(2027, 0, 4, 9, 5))).toBe('2027-01-04T09:05')
})

test('a clinic time is shown as written', () => {
  const text = formatClinicTime('2027-01-04T10:00')

  expect(text).toContain('Mon')
  expect(text).toContain('4 Jan 2027')
  expect(text).toContain('10:00')
})

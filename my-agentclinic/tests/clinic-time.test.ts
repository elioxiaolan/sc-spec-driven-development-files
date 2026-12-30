import { expect, test } from 'vitest'
import { formatClinicTime, isClinicTime, toClinicTime } from '../src/clinic-time.js'

test('a date becomes sortable local text', () => {
  expect(toClinicTime(new Date(2027, 0, 4, 9, 5))).toBe('2027-01-04T09:05')
})

test('a clinic time is shown as written', () => {
  const text = formatClinicTime('2027-01-04T10:00')

  expect(text).toContain('Mon')
  expect(text).toContain('4 Jan 2027')
  expect(text).toContain('10:00')
})

test.each(['2027-01-04T10:00', '2028-02-29T23:00'])('%s is a real time', (text) => {
  expect(isClinicTime(text)).toBe(true)
})

test.each(['', 'soon', '2027-01-04', '2027-02-30T10:00', '2027-01-04T25:00', '2027-01-04T10:00:00'])(
  '"%s" is not a real time',
  (text) => {
    expect(isClinicTime(text)).toBe(false)
  },
)

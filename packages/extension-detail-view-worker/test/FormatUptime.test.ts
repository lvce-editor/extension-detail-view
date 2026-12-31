import { expect, test } from '@jest/globals'
import { formatUptime } from '../src/parts/FormatUptime/FormatUptime.ts'

test.each([
  [0, '0s'],
  [999, '0s'],
  [45_000, '45s'],
  [59_999, '59s'],
  [60_000, '1m 0s'],
  [192_000, '3m 12s'],
  [3_599_999, '59m 59s'],
  [3_600_000, '1h 0m'],
  [7_500_000, '2h 5m'],
  [86_399_999, '23h 59m'],
  [86_400_000, '1d 0h'],
  [97_200_000, '1d 3h'],
])('formatUptime(%i) is %s', (uptime, expected) => {
  expect(formatUptime(uptime)).toBe(expected)
})

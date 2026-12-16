import { expect, test } from '@jest/globals'
import * as ParseLastUpdated from '../src/parts/ParseLastUpdated/ParseLastUpdated.ts'

test('parseLastUpdated returns undefined for undefined extension', () => {
  expect(ParseLastUpdated.parseLastUpdated(undefined)).toBe(undefined)
})

test('parseLastUpdated returns undefined for null extension', () => {
  expect(ParseLastUpdated.parseLastUpdated(null)).toBe(undefined)
})

test('parseLastUpdated returns undefined for non-object extension', () => {
  expect(ParseLastUpdated.parseLastUpdated('string')).toBe(undefined)
})

test('parseLastUpdated returns undefined when lastUpdated is undefined', () => {
  const extension = {}
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(undefined)
})

test('parseLastUpdated returns undefined when lastUpdated is null', () => {
  const extension = { lastUpdated: null }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(undefined)
})

test('parseLastUpdated returns milliseconds when lastUpdated is a millisecond timestamp', () => {
  const extension = { lastUpdated: 1_705_276_800_000 }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(1_705_276_800_000)
})

test('parseLastUpdated converts a timestamp in seconds to milliseconds', () => {
  const extension = { lastUpdated: 1_705_276_800 }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(1_705_276_800_000)
})

test('parseLastUpdated returns milliseconds when lastUpdated is a numeric string', () => {
  const extension = { lastUpdated: '1705276800000' }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(1_705_276_800_000)
})

test('parseLastUpdated parses an ISO date string', () => {
  const extension = { lastUpdated: '2024-01-15T10:30:00+05:30' }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(1_705_294_800_000)
})

test('parseLastUpdated returns undefined when lastUpdated is an invalid string', () => {
  const extension = { lastUpdated: 'invalid' }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(undefined)
})

test('parseLastUpdated returns undefined when lastUpdated is zero', () => {
  const extension = { lastUpdated: 0 }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(undefined)
})

test('parseLastUpdated returns undefined when lastUpdated is negative', () => {
  const extension = { lastUpdated: -1 }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(undefined)
})

test('parseLastUpdated returns undefined for unsupported lastUpdated values', () => {
  const extension = { lastUpdated: true }
  expect(ParseLastUpdated.parseLastUpdated(extension)).toBe(undefined)
})

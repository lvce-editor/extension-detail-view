import { expect, test } from '@jest/globals'
import * as EnsureValidLink from '../src/parts/EnsureValidLink/EnsureValidLink.ts'

test('ensureValidLink - valid HTTPS URL', () => {
  const result: string = EnsureValidLink.ensureValidLink('https://github.com/user/repo')
  expect(result).toBe('https://github.com/user/repo')
})

test.each([
  { expected: '', name: 'ensureValidLink - HTTP URL returns empty string', value: 'http://github.com/user/repo' },
  { expected: '', name: 'ensureValidLink - empty string returns empty string', value: '' },
  { expected: '', name: 'ensureValidLink - invalid URL returns empty string', value: 'not-a-valid-url' },
  { expected: '', name: 'ensureValidLink - javascript protocol returns empty string', value: 'javascript:alert("xss")' },
  { expected: '', name: 'ensureValidLink - file protocol returns empty string', value: 'file:///path/to/file' },
  {
    expected: 'https://github.com/user/repo/tree/main?branch=dev',
    name: 'ensureValidLink - https URL with path and query',
    value: 'https://github.com/user/repo/tree/main?branch=dev',
  },
  { expected: 'https://github.com:443/user/repo', name: 'ensureValidLink - https URL with port', value: 'https://github.com:443/user/repo' },
] as const)('$name', ({ expected, value }) => {
  const result: string = EnsureValidLink.ensureValidLink(value)
  expect(result).toBe(expected)
})

test('ensureValidLink - https URL with hash', () => {
  const result: string = EnsureValidLink.ensureValidLink('https://github.com/user/repo#section')
  expect(result).toBe('https://github.com/user/repo#section')
})

test('ensureValidLink - https URL with subdomain', () => {
  const result: string = EnsureValidLink.ensureValidLink('https://www.example.com/path')
  expect(result).toBe('https://www.example.com/path')
})

test('ensureValidLink - ftp protocol returns empty string', () => {
  const result: string = EnsureValidLink.ensureValidLink('ftp://example.com/file')
  expect(result).toBe('')
})

test('ensureValidLink - data protocol returns empty string', () => {
  const result: string = EnsureValidLink.ensureValidLink('data:text/plain,test')
  expect(result).toBe('')
})

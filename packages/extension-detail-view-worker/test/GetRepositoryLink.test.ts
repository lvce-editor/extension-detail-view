import { expect, test } from '@jest/globals'
import * as GetRepositoryLink from '../src/parts/GetRepositoryLink/GetRepositoryLink.ts'

test.each([
  {
    expected: 'https://github.com/user/repo',
    extension: { repository: 'https://github.com/user/repo' },
    name: 'extension with valid HTTPS repository link',
  },
  { expected: '', extension: { repository: 'http://github.com/user/repo' }, name: 'extension with HTTP repository link' },
  { expected: '', extension: { repository: 'not-a-valid-url' }, name: 'extension with invalid URL' },
  { expected: '', extension: {}, name: 'extension without repository property' },
  { expected: '', extension: { repository: null }, name: 'extension with null repository' },
  { expected: '', extension: { repository: undefined }, name: 'extension with undefined repository' },
  { expected: '', extension: { repository: 123 }, name: 'extension with non-string repository' },
  { expected: '', extension: { repository: '' }, name: 'extension with empty string repository' },
  { expected: '', extension: { repository: 'javascript:alert("xss")' }, name: 'extension with javascript protocol' },
  { expected: '', extension: { repository: 'file:///path/to/file' }, name: 'extension with file protocol' },
  {
    expected: 'https://github.com/user/repo/tree/main?branch=dev',
    extension: { repository: 'https://github.com/user/repo/tree/main?branch=dev' },
    name: 'extension with https URL with path and query',
  },
  {
    expected: 'https://github.com:443/user/repo',
    extension: { repository: 'https://github.com:443/user/repo' },
    name: 'extension with https URL with port',
  },
  { expected: '', extension: null, name: 'null extension' },
  { expected: '', extension: undefined, name: 'undefined extension' },
] as const)('getRepositoryLink - $name', ({ expected, extension }) => {
  expect(GetRepositoryLink.getRepositoryLink(extension)).toBe(expected)
})

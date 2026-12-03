import { expect, test } from '@jest/globals'
import * as GetLicenseLink from '../src/parts/GetLicenseLink/GetLicenseLink.ts'

test.each([
  {
    expected: 'https://github.com/user/repo/blob/main/LICENSE',
    extension: { repository: 'https://github.com/user/repo' },
    name: 'extension with valid GitHub HTTPS repository link',
  },
  {
    expected: 'https://github.com/user/repo/blob/main/LICENSE',
    extension: { repository: 'https://github.com/user/repo/' },
    name: 'extension with GitHub repository link with trailing slash',
  },
  {
    expected: 'https://github.com/user/repo/tree/main/blob/main/LICENSE',
    extension: { repository: 'https://github.com/user/repo/tree/main' },
    name: 'extension with GitHub repository link with path',
  },
  { expected: '#', extension: { repository: 'https://gitlab.com/user/repo' }, name: 'extension with non-GitHub HTTPS repository link' },
  { expected: '#', extension: { repository: 'http://github.com/user/repo' }, name: 'extension with HTTP repository link' },
  { expected: '#', extension: { repository: 'not-a-valid-url' }, name: 'extension with invalid URL' },
  { expected: '#', extension: {}, name: 'extension without repository property' },
  { expected: '#', extension: { repository: null }, name: 'extension with null repository' },
  { expected: '#', extension: { repository: undefined }, name: 'extension with undefined repository' },
  { expected: '#', extension: { repository: 123 }, name: 'extension with non-string repository' },
  { expected: '#', extension: { repository: '' }, name: 'extension with empty string repository' },
  { expected: '#', extension: { repository: 'javascript:alert("xss")' }, name: 'extension with javascript protocol' },
  { expected: '#', extension: { repository: 'file:///path/to/file' }, name: 'extension with file protocol' },
  {
    expected: 'https://github.com/user/repo?branch=dev/blob/main/LICENSE',
    extension: { repository: 'https://github.com/user/repo?branch=dev' },
    name: 'extension with GitHub URL with query parameters',
  },
  { expected: '#', extension: null, name: 'null extension' },
  { expected: '#', extension: undefined, name: 'undefined extension' },
] as const)('getLicenseLink - $name', ({ expected, extension }) => {
  expect(GetLicenseLink.getLicenseLink(extension)).toBe(expected)
})

import { test, expect } from '@jest/globals'
import { getRemoteSrc } from '../src/parts/GetRemoteSrc/GetRemoteSrc.ts'

test.each([
  { expected: '/remote/path/to/extension', name: 'getRemoteSrc adds /remote prefix to uri', uri2: '/path/to/extension' },
  { expected: '/remote', name: 'getRemoteSrc handles empty uri', uri2: '' },
  { expected: '/remote/path/to/extension/', name: 'getRemoteSrc handles uri with trailing slash', uri2: '/path/to/extension/' },
] as const)('$name', ({ expected, uri2 }) => {
  const uri = uri2
  const result = getRemoteSrc(uri)
  expect(result).toBe(expected)
})

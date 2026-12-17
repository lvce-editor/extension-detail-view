import { expect, test } from '@jest/globals'
import { getContentUri } from '../src/parts/GetContentUri/GetContentUri.ts'

test('returns a non-http uri unchanged', () => {
  expect(getContentUri('file:///extensions/test%20theme/color-theme.json')).toBe('file:///extensions/test%20theme/color-theme.json')
})

test('returns an absolute path unchanged', () => {
  expect(getContentUri('/extensions/test-theme/color-theme.json')).toBe('/extensions/test-theme/color-theme.json')
})

test('returns a file uri for a remote http url that maps to an absolute path', () => {
  expect(getContentUri('http://localhost:3000/remote/extensions/test%20theme/color-theme.json')).toBe(
    'file:///extensions/test%20theme/color-theme.json',
  )
})

test('returns the original url when the mapped open uri is not an absolute path', () => {
  expect(getContentUri('https://example.com/extensions/test-theme/color-theme.json')).toBe(
    'https://example.com/extensions/test-theme/color-theme.json',
  )
})

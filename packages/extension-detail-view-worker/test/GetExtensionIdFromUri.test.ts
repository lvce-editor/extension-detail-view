import { expect, test } from '@jest/globals'
import * as GetExtensionIdFromUri from '../src/parts/GetExtensionIdFromUri/GetExtensionIdFromUri.ts'

test.each([
  { expected: 'my-extension-id', name: 'getExtensionIdFromUri - normal uri', uri2: 'extension-detail://my-extension-id' },
  { expected: '', name: 'getExtensionIdFromUri - empty id', uri2: 'extension-detail://' },
  { expected: 'extra-slash', name: 'getExtensionIdFromUri - canonical uri', uri2: 'extension-detail:///extra-slash' },
  { expected: 'my-extension-id/path', name: 'getExtensionIdFromUri - uri with path', uri2: 'extension-detail://my-extension-id/path' },
  { expected: 'i', name: 'getExtensionIdFromUri - malformed uri', uri2: 'not-an-extension-uri' },
] as const)('$name', ({ expected, uri2 }) => {
  const uri = uri2
  const result = GetExtensionIdFromUri.getExtensionIdFromUri(uri)
  expect(result).toBe(expected)
})

test('getExtensionIdFromUri - encoded canonical id', () => {
  expect(GetExtensionIdFromUri.getExtensionIdFromUri('extension-detail:///publisher.name%23test')).toBe('publisher.name#test')
})

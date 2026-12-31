import { expect, test } from '@jest/globals'
import { getSecurityLinkUrl } from '../src/parts/GetSecurityLinkUrl/GetSecurityLinkUrl.ts'

test.each(['https://registry.npmjs.org', 'https://example.com:8080/path/'])('returns the url for %s', (value) => {
  expect(getSecurityLinkUrl(value)).toBe(value)
})

test.each(['Yes', 'No', '*', 'https:', 'https://', 'http://example.com', 'wss://socket.example.com', 'https://*.example.com', 'https://*'])(
  'returns no url for %s',
  (value) => {
    expect(getSecurityLinkUrl(value)).toBe('')
  },
)

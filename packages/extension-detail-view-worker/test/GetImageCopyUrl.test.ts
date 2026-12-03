import { expect, test } from '@jest/globals'
import { getImageCopyUrl } from '../src/parts/GetImageCopyUrl/GetImageCopyUrl.ts'

test.each([
  { expected: 'https://example.com/test/icon.png', iconSrc2: '/test/icon.png', name: 'getImageCopyUrl returns absolute URL with protocol and host' },
  {
    expected: 'https://example.com/assets/icons/extension.svg',
    iconSrc2: '/assets/icons/extension.svg',
    name: 'getImageCopyUrl handles different icon paths',
  },
  { expected: '', iconSrc2: '', name: 'getImageCopyUrl returns empty string when iconSrc is empty' },
] as const)('$name', ({ expected, iconSrc2 }) => {
  const iconSrc = iconSrc2
  const result = getImageCopyUrl(iconSrc, 'https:', 'example.com')
  expect(result).toBe(expected)
})

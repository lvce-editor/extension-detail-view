import { test, expect } from '@jest/globals'
import { isLanguageBasicsExtension } from '../src/parts/IsLanguageBasicsExtension/IsLanguageBasicsExtension.ts'

test.each([
  { expected: true, name: 'isLanguageBasicsExtension returns true for language basics extension', value: 'Language Basics JavaScript' },
  {
    expected: true,
    name: 'isLanguageBasicsExtension returns true for language basics extension with different language',
    value: 'Language Basics TypeScript',
  },
  { expected: false, name: 'isLanguageBasicsExtension returns false for regular extension', value: 'Regular Extension' },
] as const)('$name', ({ expected, value }) => {
  const extension = { name: value }
  const result = isLanguageBasicsExtension(extension)
  expect(result).toBe(expected)
})

test('isLanguageBasicsExtension returns undefined when name is missing', () => {
  const extension = {}
  const result = isLanguageBasicsExtension(extension)
  expect(result).toBeUndefined()
})

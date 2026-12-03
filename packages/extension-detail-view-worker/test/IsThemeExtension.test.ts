import { test, expect } from '@jest/globals'
import { isThemeExtension } from '../src/parts/IsThemeExtension/IsThemeExtension.ts'

test.each([
  { expected: true, name: 'isThemeExtension returns true for theme extension', value: 'Dark Theme' },
  { expected: true, name: 'isThemeExtension returns true for theme extension with different name', value: 'Light Theme' },
  { expected: false, name: 'isThemeExtension returns false for regular extension', value: 'Regular Extension' },
] as const)('$name', ({ expected, value }) => {
  const extension = { name: value }
  const result = isThemeExtension(extension)
  expect(result).toBe(expected)
})

test('isThemeExtension returns undefined when name is missing', () => {
  const extension = {}
  const result = isThemeExtension(extension)
  expect(result).toBeUndefined()
})

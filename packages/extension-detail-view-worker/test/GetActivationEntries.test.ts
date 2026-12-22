import { expect, test } from '@jest/globals'
import type { ActivationEntry } from '../src/parts/ActivationEntry/ActivationEntry.ts'
import * as ExtensionDetailStrings from '../src/parts/ExtensionDetailStrings/ExtensionDetailStrings.ts'
import { getActivationEntries } from '../src/parts/GetActivationEntries/GetActivationEntries.ts'

test('returns empty array when activation is empty', () => {
  const activation: readonly any[] = []

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toStrictEqual([])
})

test('returns valid entries for string activation events', () => {
  const activation: readonly any[] = ['onCommand:workbench.action.openFile', 'onLanguage:typescript', 'onView:explorer']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toHaveLength(3)
  expect(result[0]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onCommand:workbench.action.openFile',
  })
  expect(result[1]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onLanguage:typescript',
  })
  expect(result[2]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onView:explorer',
  })
})

test('handles non-string activation event', () => {
  const activation: readonly any[] = ['onCommand:workbench.action.openFile', { invalid: 'object' }, 'onLanguage:typescript']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toHaveLength(3)
  expect(result[0]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onCommand:workbench.action.openFile',
  })
  expect(result[1]).toStrictEqual({
    errorMessage: ExtensionDetailStrings.propertyMustBeOfTypeString(),
    isValid: false,
    stringValue: JSON.stringify({ invalid: 'object' }),
  })
  expect(result[2]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onLanguage:typescript',
  })
})

test('handles empty string activation event', () => {
  const activation: readonly any[] = ['onCommand:workbench.action.openFile', '', 'onLanguage:typescript']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toHaveLength(3)
  expect(result[0]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onCommand:workbench.action.openFile',
  })
  expect(result[1]).toStrictEqual({
    errorMessage: ExtensionDetailStrings.stringMustNotBeEmpty(),
    isValid: false,
    stringValue: '',
  })
  expect(result[2]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onLanguage:typescript',
  })
})

test('handles number activation event', () => {
  const activation: readonly any[] = [123, 'onCommand:workbench.action.openFile']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    errorMessage: ExtensionDetailStrings.propertyMustBeOfTypeString(),
    isValid: false,
    stringValue: '123',
  })
  expect(result[1]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onCommand:workbench.action.openFile',
  })
})

test('handles boolean activation event', () => {
  const activation: readonly any[] = [true, 'onCommand:workbench.action.openFile']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    errorMessage: ExtensionDetailStrings.propertyMustBeOfTypeString(),
    isValid: false,
    stringValue: 'true',
  })
  expect(result[1]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onCommand:workbench.action.openFile',
  })
})

test('handles null activation event', () => {
  const activation: readonly any[] = [null, 'onCommand:workbench.action.openFile']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    errorMessage: ExtensionDetailStrings.propertyMustBeOfTypeString(),
    isValid: false,
    stringValue: 'null',
  })
  expect(result[1]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onCommand:workbench.action.openFile',
  })
})

test('handles array activation event', () => {
  const activation: readonly any[] = [['invalid', 'array'], 'onCommand:workbench.action.openFile']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toHaveLength(2)
  expect(result[0]).toStrictEqual({
    errorMessage: ExtensionDetailStrings.propertyMustBeOfTypeString(),
    isValid: false,
    stringValue: '["invalid","array"]',
  })
  expect(result[1]).toStrictEqual({
    errorMessage: '',
    isValid: true,
    stringValue: 'onCommand:workbench.action.openFile',
  })
})

test('handles misspelled activation event name', () => {
  const activation: readonly unknown[] = ['onLangague:typescript']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toStrictEqual([
    {
      errorMessage: 'Invalid activation event onLangague:typescript. Did you mean onLanguage:typescript?',
      isValid: false,
      stringValue: 'onLangague:typescript',
    },
  ])
})

test('handles misspelled activation event name without an argument', () => {
  const activation: readonly unknown[] = ['onLangague']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toStrictEqual([
    {
      errorMessage: 'Invalid activation event onLangague. Did you mean onLanguage?',
      isValid: false,
      stringValue: 'onLangague',
    },
  ])
})

test('handles activation event name with incorrect casing', () => {
  const activation: readonly unknown[] = ['onWebview:builtin.chat-view']

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toStrictEqual([
    {
      errorMessage: 'Invalid activation event onWebview:builtin.chat-view. Did you mean onWebView:builtin.chat-view?',
      isValid: false,
      stringValue: 'onWebview:builtin.chat-view',
    },
  ])
})

test.each([
  {
    name: 'keeps unfamiliar activation event valid when there is no clear suggestion',
    value: 'onCustomActivation:test',
    value2: 'onCustomActivation:test',
  },
  { name: 'keeps ambiguous activation event spelling valid', value: 'onraeCompletion:test', value2: 'onraeCompletion:test' },
  { name: 'keeps wildcard activation event valid', value: '*', value2: '*' },
] as const)('$name', ({ value, value2 }) => {
  const activation: readonly unknown[] = [value]

  const result: readonly ActivationEntry[] = getActivationEntries(activation)

  expect(result).toStrictEqual([
    {
      errorMessage: '',
      isValid: true,
      stringValue: value2,
    },
  ])
})

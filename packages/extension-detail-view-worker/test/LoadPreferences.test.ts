import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { loadPreferences } from '../src/parts/LoadPreferences/LoadPreferences.ts'

const preferenceKeys = [
  'workbench.colorTheme',
  'workbnech.colorTheme',
  'extensionsShowContents',
  'application.linkProtectionEnabled',
  'extensions.linkBrowser',
]

const createPreferencesRpc = (preferences: Readonly<Record<string, unknown>>): ReturnType<typeof RendererWorker.registerMockRpc> => {
  return RendererWorker.registerMockRpc({
    'Preferences.getMany': (keys: readonly string[]) => keys.map((key) => preferences[key]),
  })
}

test('loads all preferences with one call', async () => {
  using mockRpc = createPreferencesRpc({
    'application.linkProtectionEnabled': true,
    'extensions.linkBrowser': 'simpleBrowser',
    extensionsShowContents: true,
    'workbench.colorTheme': 'dark-theme',
  })
  await expect(loadPreferences()).resolves.toStrictEqual({
    contentsEnabled: true,
    currentColorThemeId: 'dark-theme',
    linkBrowser: 'simpleBrowser',
    linkProtectionEnabled: true,
  })
  expect(mockRpc.invocations).toStrictEqual([['Preferences.getMany', preferenceKeys]])
})

test('uses defaults when preferences are not set', async () => {
  using mockRpc = createPreferencesRpc({})
  await expect(loadPreferences()).resolves.toStrictEqual({
    contentsEnabled: false,
    currentColorThemeId: '',
    linkBrowser: '',
    linkProtectionEnabled: false,
  })
  expect(mockRpc.invocations).toHaveLength(1)
})

test.each([
  { expected: true, value: true },
  { expected: true, value: 'true' },
  { expected: false, value: false },
  { expected: false, value: 'false' },
  { expected: false, value: null },
  { expected: false, value: 'other' },
])('parses boolean preference value $value', async ({ expected, value }) => {
  using mockRpc = createPreferencesRpc({ 'application.linkProtectionEnabled': value, extensionsShowContents: value })
  const preferences = await loadPreferences()
  expect(preferences.contentsEnabled).toBe(expected)
  expect(preferences.linkProtectionEnabled).toBe(expected)
  expect(mockRpc.invocations).toHaveLength(1)
})

test('falls back to the legacy color theme preference', async () => {
  using mockRpc = createPreferencesRpc({ 'workbench.colorTheme': '', 'workbnech.colorTheme': 'legacy-theme' })
  const preferences = await loadPreferences()
  expect(preferences.currentColorThemeId).toBe('legacy-theme')
  expect(mockRpc.invocations).toHaveLength(1)
})

test('prefers the current color theme over the legacy preference', async () => {
  using mockRpc = createPreferencesRpc({ 'workbench.colorTheme': 'dark-theme', 'workbnech.colorTheme': 'legacy-theme' })
  const preferences = await loadPreferences()
  expect(preferences.currentColorThemeId).toBe('dark-theme')
  expect(mockRpc.invocations).toHaveLength(1)
})

test('ignores non-string theme and link browser values', async () => {
  using mockRpc = createPreferencesRpc({ 'extensions.linkBrowser': true, 'workbench.colorTheme': 42, 'workbnech.colorTheme': 42 })
  const preferences = await loadPreferences()
  expect(preferences.currentColorThemeId).toBe('')
  expect(preferences.linkBrowser).toBe('')
  expect(mockRpc.invocations).toHaveLength(1)
})

test('uses defaults when the result is not an array', async () => {
  using mockRpc = RendererWorker.registerMockRpc({ 'Preferences.getMany': () => null })
  await expect(loadPreferences()).resolves.toStrictEqual({
    contentsEnabled: false,
    currentColorThemeId: '',
    linkBrowser: '',
    linkProtectionEnabled: false,
  })
  expect(mockRpc.invocations).toHaveLength(1)
})

test('propagates lookup failures', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.getMany': () => {
      throw new Error('failed')
    },
  })
  await expect(loadPreferences()).rejects.toThrow('failed')
  expect(mockRpc.invocations).toHaveLength(1)
})

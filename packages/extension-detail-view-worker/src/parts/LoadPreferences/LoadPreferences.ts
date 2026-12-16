import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailPreferences } from '../ExtensionDetailPreferences/ExtensionDetailPreferences.ts'

// Keep in sync with the destructuring order in loadPreferences.
const preferenceKeys: readonly string[] = [
  'workbench.colorTheme',
  'workbnech.colorTheme',
  'extensionsShowContents',
  'application.linkProtectionEnabled',
  'extensions.linkBrowser',
]

const isEnabled = (value: unknown): boolean => {
  return value === true || value === 'true'
}

const getString = (value: unknown): string => {
  return typeof value === 'string' ? value : ''
}

// Loads every preference the extension detail view needs with a single renderer worker call.
export const loadPreferences = async (): Promise<ExtensionDetailPreferences> => {
  const values: unknown = await RendererWorker.invoke('Preferences.getMany', preferenceKeys)
  const [colorTheme, legacyColorTheme, showContents, linkProtection, linkBrowser] = Array.isArray(values) ? values : []
  return {
    contentsEnabled: isEnabled(showContents),
    currentColorThemeId: getString(colorTheme) || getString(legacyColorTheme),
    linkBrowser: getString(linkBrowser),
    linkProtectionEnabled: isEnabled(linkProtection),
  }
}

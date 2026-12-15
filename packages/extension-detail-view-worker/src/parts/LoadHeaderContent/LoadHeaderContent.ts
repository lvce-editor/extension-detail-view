import type { Extension } from '../Extension/Extension.ts'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import type { HeaderData } from '../HeaderData/HeaderData.ts'
import * as ExtensionDisplay from '../ExtensionDisplay/ExtensionDisplay.ts'
import * as GetBadge from '../GetBadge/GetBadge.ts'
import * as HasColorThemes from '../HasColorThemes/HasColorThemes.ts'
import { isBuiltinExtension } from '../IsBuiltinExtension/IsBuiltinExtension.ts'

export const loadHeaderContent = (state: ExtensionDetailState, platform: number, extension: Extension): HeaderData => {
  const { assetDir, builtinExtensionsBadgeEnabled } = state
  const iconSrc = ExtensionDisplay.getIcon(extension, platform, assetDir)
  const description = ExtensionDisplay.getDescription(extension)
  const name = ExtensionDisplay.getName(extension)
  // Keeps the previous untyped result: undefined when the manifest has neither uri nor path.
  const extensionUri = (extension.uri || extension.path) as string
  const extensionId = extension?.id || 'n/a'
  const extensionVersion = extension?.version || 'n/a'
  const hasColorTheme = HasColorThemes.hasColorThemes(extension)
  const isBuiltin = isBuiltinExtension(extension)
  const badge = GetBadge.getBadge(isBuiltin, builtinExtensionsBadgeEnabled)
  const downloadCount = isBuiltin ? 'n/a' : ExtensionDisplay.getDownloadCount(extension)
  const rating = isBuiltin ? 'n/a' : ExtensionDisplay.getRating(extension)
  return {
    badge,
    description,
    downloadCount,
    extension,
    extensionId,
    extensionUri,
    extensionVersion,
    hasColorTheme,
    iconSrc,
    name,
    rating,
  }
}

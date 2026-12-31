import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'

// uri is optional in the manifest; fall back to the folder shown in the size link's title.
export const getExtensionFolderUri = (state: ExtensionDetailState): string | undefined => {
  const { extension, extensionUri } = state
  return extension.uri || extensionUri || undefined
}

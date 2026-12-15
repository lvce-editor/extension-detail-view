import type { Extension } from '../Extension/Extension.ts'
export const getColorThemeId = (extension: Extension | null | undefined): string | undefined => {
  if (extension && Array.isArray(extension.colorThemes) && extension.colorThemes.length > 0) {
    const colorTheme = extension.colorThemes[0]
    return colorTheme.id || colorTheme.label
  }
  return undefined
}

export const getColorThemeLabel = (extension: Extension | null | undefined): string | undefined => {
  if (extension && Array.isArray(extension.colorThemes) && extension.colorThemes.length > 0) {
    const colorTheme = extension.colorThemes[0]
    return colorTheme.label
  }
  return undefined
}

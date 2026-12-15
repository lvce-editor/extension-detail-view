import type { Extension } from '../Extension/Extension.ts'
export const hasColorThemes = (extension: Extension | null | undefined): boolean => {
  return Boolean(extension && extension.colorThemes && extension.colorThemes.length > 0)
}

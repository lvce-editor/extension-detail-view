import type { Extension } from '../Extension/Extension.ts'
export const isThemeExtension = (extension: Extension): string | boolean | undefined => {
  return extension.name && extension.name.endsWith(' Theme')
}

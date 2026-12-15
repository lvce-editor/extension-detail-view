import type { Extension } from '../Extension/Extension.ts'
export const isLanguageBasicsExtension = (extension: Extension): string | boolean | undefined => {
  return extension.name && extension.name.startsWith('Language Basics')
}

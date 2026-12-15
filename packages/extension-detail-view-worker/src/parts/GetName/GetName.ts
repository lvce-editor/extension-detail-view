import type { Extension } from '../Extension/Extension.ts'
export const getName = (extension: Extension | null | undefined): string => {
  if (extension && extension.name) {
    return extension.name
  }
  if (extension && extension.id) {
    return extension.id
  }
  return 'n/a'
}

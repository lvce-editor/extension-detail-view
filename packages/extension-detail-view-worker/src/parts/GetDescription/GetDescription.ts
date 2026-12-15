import type { Extension } from '../Extension/Extension.ts'
export const getDescription = (extension: Extension | null | undefined): string => {
  if (!extension || !extension.description) {
    return 'n/a'
  }
  return extension.description
}

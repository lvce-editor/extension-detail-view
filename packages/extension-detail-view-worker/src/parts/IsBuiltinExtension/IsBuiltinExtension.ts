import type { Extension } from '../Extension/Extension.ts'

export const isBuiltinExtension = (extension: Extension | null | undefined): boolean => {
  return Boolean(extension?.isBuiltin || extension?.builtin || extension?.id?.startsWith('builtin'))
}

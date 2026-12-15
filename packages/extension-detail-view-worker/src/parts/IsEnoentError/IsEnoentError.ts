import * as ErrorCodes from '../ErrorCodes/ErrorCodes.ts'

export const isEnoentError = (error: unknown): boolean => {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === ErrorCodes.ENOENT
}

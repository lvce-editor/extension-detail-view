import type { Extension } from '../Extension/Extension.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'

export interface DataCollectionInfo {
  readonly message: string
  readonly types: readonly string[]
}

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === 'string' && value.length > 0
}

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null
}

// extension.json: "dataCollection": { "collects": boolean, "types": string[] }
export const getDataCollectionInfo = (extension: Extension): DataCollectionInfo => {
  const dataCollection = extension?.dataCollection
  if (!isRecord(dataCollection) || typeof dataCollection.collects !== 'boolean') {
    return { message: ExtensionDetailStrings.dataCollectionNotDeclared(), types: [] }
  }
  if (!dataCollection.collects) {
    return { message: ExtensionDetailStrings.dataCollectionNone(), types: [] }
  }
  const types: readonly string[] = Array.isArray(dataCollection.types) ? dataCollection.types.filter(isNonEmptyString) : []
  if (types.length === 0) {
    return { message: ExtensionDetailStrings.dataCollectionUnspecified(), types }
  }
  return { message: ExtensionDetailStrings.dataCollectionCollects(), types }
}

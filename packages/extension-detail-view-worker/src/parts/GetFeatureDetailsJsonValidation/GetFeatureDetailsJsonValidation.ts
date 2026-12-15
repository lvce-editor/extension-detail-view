import type { Extension, ExtensionJsonValidation } from '../Extension/Extension.ts'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import type { Row } from '../Row/Row.ts'
import * as GetJsonValidationTableEntry from '../GetJsonValidationTableEntry/GetJsonValidationTableEntry.ts'

export const getFeatureDetailsJsonValidation = (extension: Extension): Partial<ExtensionDetailState> => {
  const validations = extension.jsonValidation || []
  // Raw manifest entries are passed to the table mapper, which expects JsonValidationInfo.
  // This behavior is pinned by test/GetJsonValidationTableEntries.test.ts, so it is kept as-is.
  const mapEntry = GetJsonValidationTableEntry.getJsonValidationTableEntry as unknown as (entry: ExtensionJsonValidation) => Row
  const rows: readonly Row[] = validations.map(mapEntry)
  return {
    jsonValidation: rows,
  }
}

import { hasProperty } from '../HasProperty/HasProperty.ts'

// The Data Collection feature is only shown when the extension manifest declares a dataCollection property.
// A property that is present but undefined counts as not declared.
export const featureDataCollectionEnabled = (extension: unknown): boolean => {
  if (!hasProperty(extension, 'dataCollection')) {
    return false
  }
  return extension.dataCollection !== undefined
}

import type { Extension } from '../Extension/Extension.ts'
import type { FeatureState } from '../FeatureState/FeatureState.ts'

export type FeatureDataCollectionState = FeatureState<'extension'>

export const getDataCollectionDetails = async (extension: Extension): Promise<FeatureDataCollectionState> => {
  return { extension }
}

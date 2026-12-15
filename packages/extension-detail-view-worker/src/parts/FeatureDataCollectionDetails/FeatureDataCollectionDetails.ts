import type { FeatureState } from '../FeatureState/FeatureState.ts'

export type FeatureDataCollectionState = FeatureState<'extension'>

export const getDataCollectionDetails = async (extension: any): Promise<FeatureDataCollectionState> => {
  return { extension }
}

import type { Extension } from '../Extension/Extension.ts'
import type { FeatureState } from '../FeatureState/FeatureState.ts'

export type FeatureSecurityState = FeatureState<'extension'>

export const getSecurityDetails = async (extension: Extension): Promise<FeatureSecurityState> => {
  return { extension }
}

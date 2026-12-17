import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import * as FeatureRegistry from '../FeatureRegistry/FeatureRegistry.ts'

export const selectFeature = async (state: ExtensionDetailState, name: string): Promise<ExtensionDetailState> => {
  if (!name) {
    return state
  }
  const { baseUrl, cacheName, extension, features, locationProtocol } = state
  const newFeatures = features.map((feature) => {
    if (feature.id === name) {
      return {
        ...feature,
        selected: true,
      }
    }
    return {
      ...feature,
      selected: false,
    }
  })
  const fn = FeatureRegistry.getFeatureDetailsHandler(name)
  const partialNewState = await fn(extension, baseUrl, locationProtocol, cacheName)
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
    ...state,
    ...partialNewState,
    features: newFeatures,
    selectedFeature: name,
  }
}

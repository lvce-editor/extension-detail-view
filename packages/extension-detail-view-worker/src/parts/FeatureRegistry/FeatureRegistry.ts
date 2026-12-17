import type { Extension } from '../Extension/Extension.ts'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import type { Feature } from '../Feature/Feature.ts'
import type { FeatureDefinition } from '../FeatureDefinition/FeatureDefinition.ts'
import type { FeatureDetailsHandler, FeatureDomHandler } from '../FeatureDetailsHandler/FeatureDetailsHandler.ts'
import { FeatureNotFoundError } from '../FeatureNotFoundError/FeatureNotFoundError.ts'
import { getFeatureUnsupportedVirtualDom } from '../FeatureUnsupportedVirtualDom/FeatureUnsupportedVirtualDom.ts'

interface RegisteredFeature {
  readonly getDetails: FeatureDetailsHandler
  readonly getLabel: () => string
  readonly getVirtualDom: FeatureDomHandler
  readonly id: string
  readonly isEnabled: (extension: Extension) => boolean
}

const features: Record<string, RegisteredFeature> = Object.create(null)

export const register = <Key extends keyof ExtensionDetailState>(feature: FeatureDefinition<Key>): void => {
  features[feature.id] = feature
}

export const getFeatures = (selectedFeature: string, extension: Extension): readonly Feature[] => {
  const allFeatures = Object.values(features)
  const enabledFeatures = allFeatures.filter((item) => item.isEnabled(extension))
  const hasSelectedFeature = enabledFeatures.some((item) => item.id === selectedFeature)
  const actualSelectedFeature = hasSelectedFeature ? selectedFeature : enabledFeatures[0]?.id
  const converted: readonly Feature[] = enabledFeatures.map((item) => {
    return {
      id: item.id,
      label: item.getLabel(),
      selected: item.id === actualSelectedFeature,
    }
  })

  return converted
}

export const getFeatureDetailsHandler = (featureName: string): FeatureDetailsHandler => {
  const feature = features[featureName] as RegisteredFeature | undefined
  if (!feature) {
    throw new FeatureNotFoundError(featureName)
  }
  return feature.getDetails
}

export const getFeatureVirtualDomHandler = (featureName: string): FeatureDomHandler => {
  const feature = features[featureName] as RegisteredFeature | undefined
  if (!feature) {
    return getFeatureUnsupportedVirtualDom
  }
  return feature.getVirtualDom
}

export const clearRegistry = (): void => {
  for (const key of Object.keys(features)) {
    delete features[key]
  }
}

import type { Extension } from '../Extension/Extension.ts'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import type { FeatureState } from '../FeatureState/FeatureState.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'

export interface FeatureDefinition<Key extends keyof ExtensionDetailState = never> {
  readonly getDetails: (extension: Extension, baseUrl: string, locationProtocol: string, cacheName: string) => Promise<FeatureState<Key>>
  readonly getLabel: () => string
  readonly getVirtualDom: (state: FeatureState<Key>) => readonly VirtualDomNode[]
  readonly id: string
  readonly isEnabled: (extension: Extension) => boolean
}

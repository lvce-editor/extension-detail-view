import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import type { Extension } from '../Extension/Extension.ts'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'

export interface FeatureDetailsHandler {
  (
    extension: Extension,
    baseUrl: string,
    locationProtocol: string,
    cacheName: string,
  ): Partial<ExtensionDetailState> | Promise<Partial<ExtensionDetailState>>
}

export interface FeatureDomHandler {
  (state: ExtensionDetailState): readonly VirtualDomNode[]
}

import type { FeatureDataCollectionState } from '../FeatureDataCollectionDetails/FeatureDataCollectionDetails.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as GetDataCollectionVirtualDom from '../GetDataCollectionVirtualDom/GetDataCollectionVirtualDom.ts'

export const getDataCollectionVirtualDom = (state: FeatureDataCollectionState): readonly VirtualDomNode[] => {
  const { extension } = state
  return GetDataCollectionVirtualDom.getDataCollectionVirtualDom(extension)
}

import { AriaRoles, mergeClassNames, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { Extension } from '../Extension/Extension.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'
import { getDataCollectionInfo } from '../GetDataCollectionInfo/GetDataCollectionInfo.ts'
import { text } from '../VirtualDomHelpers/VirtualDomHelpers.ts'

const panelClassName = mergeClassNames(ClassNames.FeatureContent, ClassNames.DataCollection)

const headingNode: VirtualDomNode = {
  childCount: 1,
  className: ClassNames.FeatureContentHeading,
  type: VirtualDomElements.H1,
}

const messageNode: VirtualDomNode = {
  childCount: 1,
  type: VirtualDomElements.P,
}

const listItemNode: VirtualDomNode = {
  childCount: 1,
  type: VirtualDomElements.Li,
}

const getPanelNode = (childCount: number): VirtualDomNode => {
  return {
    childCount,
    className: panelClassName,
    role: AriaRoles.Panel,
    type: VirtualDomElements.Div,
  }
}

const getListNode = (childCount: number): VirtualDomNode => {
  return {
    childCount,
    className: ClassNames.DataCollectionList,
    type: VirtualDomElements.Ul,
  }
}

export const getDataCollectionVirtualDom = (extension: Extension): readonly VirtualDomNode[] => {
  const { message, types } = getDataCollectionInfo(extension)
  const listNodes: readonly VirtualDomNode[] =
    types.length === 0 ? [] : [getListNode(types.length), ...types.flatMap((type) => [listItemNode, text(type)])]
  return [
    getPanelNode(types.length > 0 ? 3 : 2),
    headingNode,
    text(ExtensionDetailStrings.dataCollection()),
    messageNode,
    text(message),
    ...listNodes,
  ]
}

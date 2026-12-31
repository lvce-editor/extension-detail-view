import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getSecurityLinkUrl } from '../GetSecurityLinkUrl/GetSecurityLinkUrl.ts'
import { text } from '../VirtualDomHelpers/VirtualDomHelpers.ts'

const separatorNode: VirtualDomNode = text(', ')

const getItemVirtualDom = (value: string): readonly VirtualDomNode[] => {
  const url = getSecurityLinkUrl(value)
  if (!url) {
    return [text(value)]
  }
  return [
    {
      childCount: 1,
      className: ClassNames.Link,
      href: url,
      onClick: DomEventListenerFunctions.HandleResourceLinkClick,
      rel: 'noopener noreferrer',
      target: '_blank',
      type: VirtualDomElements.A,
    },
    text(value),
  ]
}

export const getSecurityValueVirtualDom = (values: readonly string[]): readonly VirtualDomNode[] => {
  return [
    {
      childCount: values.length * 2 - 1,
      className: ClassNames.SecurityDefinitionListValue,
      type: VirtualDomElements.Dd,
    },
    ...values.flatMap((value, index) => {
      const itemDom = getItemVirtualDom(value)
      return index === 0 ? itemDom : [separatorNode, ...itemDom]
    }),
  ]
}

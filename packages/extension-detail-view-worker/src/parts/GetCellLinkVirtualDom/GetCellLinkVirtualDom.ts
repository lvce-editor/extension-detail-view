import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as MergeClassNames from '../MergeClassNames/MergeClassNames.ts'
import { text } from '../VirtualDomHelpers/VirtualDomHelpers.ts'

interface TitleProps {
  readonly title?: string
}

const getTitleProps = (title: string | undefined): TitleProps => {
  if (title) {
    return { title }
  }
  return {}
}

export const getCellLinkVirtualDom = (
  value: string,
  props?: { readonly className?: string; readonly title?: string; readonly href: string },
): readonly VirtualDomNode[] => {
  const href = props?.href
  const linkProps = href?.startsWith('file://') ? { onClick: DomEventListenerFunctions.HandleResourceLinkClick } : {}
  const tdClassName = MergeClassNames.mergeClassNames(ClassNames.TableCell, props?.className || '')
  return [
    {
      childCount: 1,
      className: tdClassName,
      type: VirtualDomElements.Td,
      ...getTitleProps(props?.title),
    },
    {
      childCount: 1,
      className: ClassNames.Link,
      href,
      ...linkProps,
      rel: 'noopener noreferrer',
      target: '_blank',
      type: VirtualDomElements.A,
    },
    text(value),
  ]
}

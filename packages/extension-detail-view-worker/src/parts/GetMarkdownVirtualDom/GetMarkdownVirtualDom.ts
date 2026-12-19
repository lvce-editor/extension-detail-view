import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as AddMarkdownImageErrorHandlers from '../AddMarkdownImageErrorHandlers/AddMarkdownImageErrorHandlers.ts'
import * as Assert from '../Assert/Assert.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getNodeChildCount } from '../GetNodeChildCount/GetNodeChildCount.ts'
import { getScrollToTopVirtualDom } from '../GetScrollToTopVirtualDom/GetScrollToTopVirtualDom.ts'
import * as MarkdownWorker from '../MarkdownWorker/MarkdownWorker.ts'

interface MarkdownOptions {
  readonly readmeContextMenuEnabled?: boolean
  readonly scrollToTopEnabled?: boolean
}

const addReadmeContextMenu = (dom: readonly VirtualDomNode[]): readonly VirtualDomNode[] => {
  let pendingChildren = 0
  return dom.map((node) => {
    const isTopLevelNode = pendingChildren === 0
    pendingChildren = Math.max(0, pendingChildren - 1) + getNodeChildCount(node)
    if (!isTopLevelNode) {
      return node
    }
    return {
      ...node,
      onContextMenu: DomEventListenerFunctions.HandleReadmeContextMenu,
    }
  })
}

const withMarkdownEventHandlers = (node: VirtualDomNode): VirtualDomNode => {
  return {
    ...node,
    onClick: DomEventListenerFunctions.HandleReadmeClick,
    onScroll: DomEventListenerFunctions.HandleReadmeScroll,
    onSelectionChange: DomEventListenerFunctions.HandleSelectionChange,
  }
}

// Attaches the link-click, scroll-position and selection handlers to the root node without adding a scroll-to-top button.
export const addMarkdownEventHandlers = (dom: readonly VirtualDomNode[]): readonly VirtualDomNode[] => {
  if (dom.length === 0) {
    return dom
  }
  const [firstNode, ...rest] = dom
  return [withMarkdownEventHandlers(firstNode), ...rest]
}

const addScrollToTopVirtualDom = (dom: readonly VirtualDomNode[]): readonly VirtualDomNode[] => {
  const [firstNode, ...rest] = dom
  const extraDom = getScrollToTopVirtualDom(true)
  return [
    {
      ...withMarkdownEventHandlers(firstNode),
      childCount: getNodeChildCount(firstNode) + 1,
    },
    ...extraDom,
    ...rest,
  ]
}

export const getMarkdownVirtualDom = async (html: string, options?: MarkdownOptions): Promise<readonly VirtualDomNode[]> => {
  Assert.string(html)
  let dom = AddMarkdownImageErrorHandlers.addMarkdownImageErrorHandlers(await MarkdownWorker.getVirtualDom(html))
  if (options?.scrollToTopEnabled) {
    dom = addScrollToTopVirtualDom(dom)
  }
  if (options?.readmeContextMenuEnabled) {
    dom = addReadmeContextMenu(dom)
  }
  return dom
}

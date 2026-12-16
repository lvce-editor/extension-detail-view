import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import { getNodeChildCount } from '../GetNodeChildCount/GetNodeChildCount.ts'

export const getVirtualDomChildCount = (dom: readonly VirtualDomNode[]): number => {
  const max = dom.length - 1
  let stack: VirtualDomNode[] = []
  for (let i = max; i >= 0; i--) {
    const element = dom[i]
    const childCount = getNodeChildCount(element)
    if (childCount > 0) {
      stack = stack.slice(childCount)
    }
    stack.unshift(element)
  }
  return stack.length
}

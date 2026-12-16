interface NodeWithOptionalChildCount {
  readonly childCount?: number
}

// virtual-dom-worker treats a node without childCount as a leaf node.
export const getNodeChildCount = (node: NodeWithOptionalChildCount): number => {
  return node.childCount ?? 0
}

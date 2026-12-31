import { text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'
import { formatUptime } from '../FormatUptime/FormatUptime.ts'

const definitionTermNode: VirtualDomNode = {
  childCount: 1,
  type: VirtualDomElements.Dt,
}

const definitionDescriptionNode: VirtualDomNode = {
  childCount: 1,
  type: VirtualDomElements.Dd,
}

export const getUptimeVirtualDom = (uptime: number): readonly VirtualDomNode[] => {
  if (!Number.isFinite(uptime) || uptime <= 0) {
    return []
  }
  return [definitionTermNode, text(ExtensionDetailStrings.uptime()), definitionDescriptionNode, text(formatUptime(uptime))]
}

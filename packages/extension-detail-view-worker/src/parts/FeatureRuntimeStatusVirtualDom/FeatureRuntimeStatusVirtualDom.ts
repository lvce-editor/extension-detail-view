import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { FeatureRuntimeStatusState } from '../FeatureRuntimeStatusDetails/FeatureRuntimeStatusDetails.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'
import * as GetActivationTimeVirtualDom from '../GetActivationTimeVirtualDom/GetActivationTimeVirtualDom.ts'
import * as GetFeatureContentHeadingVirtualDom from '../GetFeatureContentHeadingVirtualDom/GetFeatureContentHeadingVirtualDom.ts'
import * as GetMemoryUsageVirtualDom from '../GetMemoryUsageVirtualDom/GetMemoryUsageVirtualDom.ts'
import * as GetRuntimeActivationEventVirtualDom from '../GetRuntimeActivationEventVirtualDom/GetRuntimeActivationEventVirtualDom.ts'
import * as GetStatusVirtualDom from '../GetStatusVirtualDom/GetStatusVirtualDom.ts'
import * as GetUptimeVirtualDom from '../GetUptimeVirtualDom/GetUptimeVirtualDom.ts'
import * as RuntimeStatusType from '../RuntimeStatusType/RuntimeStatusType.ts'

interface FeatureRuntimeStatusViewState extends FeatureRuntimeStatusState {
  readonly disabled?: boolean
}

const featureContentNode: VirtualDomNode = {
  childCount: 2,
  className: ClassNames.FeatureContent,
  type: VirtualDomElements.Div,
}

const getChildCount = (status: number, activationEvent: string, activationTime: number, memoryUsage: number, uptime: number): number => {
  let childCount = 0
  childCount += 2 // status
  if (activationEvent) {
    childCount += 2
  }
  if (activationTime) {
    childCount += 2
  }
  if (memoryUsage > 0) {
    childCount += 2
  }
  if (uptime > 0) {
    childCount += 2
  }
  return childCount
}

export const getRuntimeStatusVirtualDom = (state: FeatureRuntimeStatusViewState): readonly VirtualDomNode[] => {
  const { activationTime, disabled, memoryUsage, status, uptime, wasActivatedByEvent } = state
  const displayedStatus = disabled ? RuntimeStatusType.Disabled : status
  const heading = ExtensionDetailStrings.runtimeStatus()
  const childCount = getChildCount(status, wasActivatedByEvent, activationTime, memoryUsage, uptime)
  return [
    featureContentNode,
    ...GetFeatureContentHeadingVirtualDom.getFeatureContentHeadingVirtualDom(heading),
    {
      childCount,
      className: 'RuntimeStatusDefinitionList',
      type: VirtualDomElements.Dl,
    },
    ...GetStatusVirtualDom.getStatusVirtualDom(displayedStatus),
    ...GetRuntimeActivationEventVirtualDom.getRuntimeActivationEventVirtualDom(wasActivatedByEvent),
    ...GetActivationTimeVirtualDom.getActivationTimeVirtualDom(activationTime),
    ...GetMemoryUsageVirtualDom.getMemoryUsageVirtualDom(memoryUsage),
    ...GetUptimeVirtualDom.getUptimeVirtualDom(uptime),
  ]
}

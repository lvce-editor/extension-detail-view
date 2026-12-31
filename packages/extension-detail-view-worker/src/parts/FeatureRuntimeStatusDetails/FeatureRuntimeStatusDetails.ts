import type { Extension } from '../Extension/Extension.ts'
import type { FeatureState } from '../FeatureState/FeatureState.ts'
import { getRuntimeStatus } from '../GetRuntimeStatus/GetRuntimeStatus.ts'

export type FeatureRuntimeStatusState = FeatureState<'activationTime' | 'memoryUsage' | 'status' | 'uptime' | 'wasActivatedByEvent'>

export const getRuntimeStatusDetails = async (extension: Extension): Promise<FeatureRuntimeStatusState> => {
  const { activationEvent, activationTime, memoryUsage = 0, status, uptime = 0 } = await getRuntimeStatus(extension.id)
  return {
    activationTime,
    memoryUsage,
    status,
    uptime,
    wasActivatedByEvent: activationEvent,
  }
}

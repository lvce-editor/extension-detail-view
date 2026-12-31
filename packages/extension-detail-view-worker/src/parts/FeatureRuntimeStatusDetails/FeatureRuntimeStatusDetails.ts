import type { Extension } from '../Extension/Extension.ts'
import type { FeatureState } from '../FeatureState/FeatureState.ts'
import { getRuntimeStatus } from '../GetRuntimeStatus/GetRuntimeStatus.ts'

export type FeatureRuntimeStatusState = FeatureState<'activationTime' | 'memoryUsage' | 'status' | 'wasActivatedByEvent'>

export const getRuntimeStatusDetails = async (extension: Extension): Promise<FeatureRuntimeStatusState> => {
  const { activationEvent, activationTime, memoryUsage = 0, status } = await getRuntimeStatus(extension.id)
  return {
    activationTime,
    memoryUsage,
    status,
    wasActivatedByEvent: activationEvent,
  }
}

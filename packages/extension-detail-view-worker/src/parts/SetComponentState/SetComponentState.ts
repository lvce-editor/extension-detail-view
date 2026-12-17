import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import * as ExtensionDetailStates from '../ExtensionDetailStates/ExtensionDetailStates.ts'

const applyComponentState = (currentState: ExtensionDetailState, value: unknown): ExtensionDetailState => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError('Extension Detail state must be an object')
  }
  const state = value as ExtensionDetailState
  const { uid } = state
  const { uid: currentUid } = currentState
  if (uid !== currentUid) {
    throw new Error(`Extension Detail state uid must remain ${currentUid}`)
  }
  return state
}

export const setComponentState = ExtensionDetailStates.wrapCommand(applyComponentState)

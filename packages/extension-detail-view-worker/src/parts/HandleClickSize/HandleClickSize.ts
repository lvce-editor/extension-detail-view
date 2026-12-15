import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'

export const handleClickSize = async (state: ExtensionDetailState): Promise<ExtensionDetailState> => {
  const { extension } = state
  // uri is optional in the manifest; the previously untyped value is passed through unchanged.
  const uri = extension.uri as string
  await RendererWorker.openNativeFolder(uri)
  return state
}

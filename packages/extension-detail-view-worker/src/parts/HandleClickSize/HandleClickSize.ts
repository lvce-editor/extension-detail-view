import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import * as GetExtensionFolderUri from '../GetExtensionFolderUri/GetExtensionFolderUri.ts'

export const handleClickSize = async (state: ExtensionDetailState): Promise<ExtensionDetailState> => {
  const uri = GetExtensionFolderUri.getExtensionFolderUri(state)
  try {
    if (!uri) {
      throw new Error('The folder of this extension is unknown')
    }
    await RendererWorker.openNativeFolder(uri)
  } catch (error) {
    await RendererWorker.showErrorDialog(error)
  }
  return state
}

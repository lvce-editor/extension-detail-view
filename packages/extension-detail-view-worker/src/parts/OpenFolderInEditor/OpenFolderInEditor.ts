import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import * as GetExtensionFolderUri from '../GetExtensionFolderUri/GetExtensionFolderUri.ts'

// Switches the current window's workspace to the extension's folder, like Open Folder does.
export const openFolderInEditor = async (state: ExtensionDetailState): Promise<ExtensionDetailState> => {
  const uri = GetExtensionFolderUri.getExtensionFolderUri(state)
  try {
    if (!uri) {
      throw new Error('The folder of this extension is unknown')
    }
    await RendererWorker.invoke('Workspace.setUri', uri)
  } catch (error) {
    await RendererWorker.showErrorDialog(error)
  }
  return state
}

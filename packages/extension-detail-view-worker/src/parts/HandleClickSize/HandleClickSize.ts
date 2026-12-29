import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'

export const handleClickSize = async (state: ExtensionDetailState): Promise<ExtensionDetailState> => {
  const { extension, extensionUri } = state
  // uri is optional in the manifest; fall back to the folder shown in the size link's title.
  const uri: string | undefined = extension.uri || extensionUri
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

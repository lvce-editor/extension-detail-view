import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import { uninstallExtension } from '../UninstallExtension/UninstallExtension.ts'

export const handleClickUninstall = async (state: ExtensionDetailState): Promise<ExtensionDetailState> => {
  const { extension } = state
  // id is optional in the manifest; the previously untyped value is passed through unchanged.
  const id = extension.id as string
  try {
    await uninstallExtension(id)
    return {
      ...state,
      buttons: [],
    }
  } catch (error) {
    await RendererWorker.showErrorDialog(error)
    return state
  }
}

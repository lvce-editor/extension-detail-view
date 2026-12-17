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
      // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
      ...state,
      buttons: [],
    }
  } catch (error) {
    await RendererWorker.showErrorDialog(error)
    return state
  }
}

import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import * as InputName from '../InputName/InputName.ts'
import { loadContent } from '../LoadContent/LoadContent.ts'
import { saveState } from '../SaveState/SaveState.ts'

export const handleExtensionsChanged = async (state: ExtensionDetailState): Promise<ExtensionDetailState> => {
  const { platform } = state
  const savedState = saveState(state)
  // keep the selected tab, feature and scroll positions when the extension
  // changes (e.g. it is enabled or disabled) instead of resetting the view
  return loadContent(state, platform, {
    ...savedState,
    selectedTab: savedState.selectedTab || InputName.Details,
  })
}

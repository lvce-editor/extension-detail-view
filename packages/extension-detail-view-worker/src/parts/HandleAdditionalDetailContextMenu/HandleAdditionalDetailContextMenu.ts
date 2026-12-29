import { MenuEntryId } from '@lvce-editor/constants'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import * as ContextMenu from '../ContextMenu/ContextMenu.ts'
import * as LocalMenuEntryId from '../MenuEntryId/MenuEntryId.ts'
import * as SizeLinkId from '../SizeLinkId/SizeLinkId.ts'

export const handleAdditionalDetailContextMenu = async (
  state: ExtensionDetailState,
  x: number,
  y: number,
  nodeName: string,
  href: string,
  targetId: string,
): Promise<ExtensionDetailState> => {
  const { uid } = state
  if (targetId === SizeLinkId.SizeLinkId) {
    await ContextMenu.show2(uid, LocalMenuEntryId.ExtensionDetailSizeContextMenu, x, y, {
      menuId: LocalMenuEntryId.ExtensionDetailSizeContextMenu,
    })
    return state
  }
  await ContextMenu.show2(uid, MenuEntryId.ExtensionDetailReadme, x, y, {
    href,
    menuId: MenuEntryId.ExtensionDetailReadme,
    nodeName,
  })
  return state
}

import { MenuEntryId, MenuItemFlags } from '@lvce-editor/constants'
import type { ContextMenuProps } from '../ContextMenuProps/ContextMenuProps.ts'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'
import { getDisableMenuEntries, getEnableMenuEntries } from '../GetExtensionEnablementMenuEntries/GetExtensionEnablementMenuEntries.ts'
import { getMenuEntriesImage } from '../GetMenuEntriesImage/GetMenuEntriesImage.ts'
import * as LocalMenuEntryId from '../MenuEntryId/MenuEntryId.ts'

const getReadOnlyTextMenuEntries = (href: string): readonly MenuEntry[] => {
  const entries: MenuEntry[] = [
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'cut',
      label: ExtensionDetailStrings.cut(),
    },
    {
      args: [],
      command: 'ClipBoard.execCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: ExtensionDetailStrings.copy(),
    },
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'paste',
      label: ExtensionDetailStrings.paste(),
    },
  ]
  if (href) {
    entries.push({
      args: [href],
      command: 'ExtensionDetail.copyReadmeLink',
      flags: MenuItemFlags.None,
      id: 'copyLink',
      label: ExtensionDetailStrings.copyLink(),
    })
  }
  return entries
}

// The size value opens the extension's folder (see HandleClickSize), so the copy item copies the same uri.
const getSizeMenuEntries = (uri: string | undefined): readonly MenuEntry[] => {
  const entries = getReadOnlyTextMenuEntries('')
  const openFolderEntry: MenuEntry = {
    args: [],
    command: 'ExtensionDetail.openFolderInEditor',
    flags: MenuItemFlags.None,
    id: 'openFolderInEditor',
    label: ExtensionDetailStrings.openFolderInEditor(),
  }
  if (!uri) {
    return [...entries, openFolderEntry]
  }
  return [
    ...entries,
    {
      args: [uri],
      command: 'ExtensionDetail.copyReadmeLink',
      flags: MenuItemFlags.None,
      id: 'copyUrl',
      label: ExtensionDetailStrings.copyUrl(),
    },
    openFolderEntry,
  ]
}

export const getMenuEntries2 = (state: ExtensionDetailState, props: ContextMenuProps): readonly MenuEntry[] => {
  if (props.menuId === MenuEntryId.ExtensionDetailIconContextMenu) {
    return getMenuEntriesImage(state, props)
  }
  if (props.menuId === MenuEntryId.ManageExtension) {
    return [
      {
        args: [],
        command: 'ExtensionDetail.copyExtensionInfo',
        flags: MenuItemFlags.None,
        id: 'copy',
        label: ExtensionDetailStrings.copy(),
      },
      {
        args: [],
        command: 'ExtensionDetail.copyExtensionId',
        flags: MenuItemFlags.None,
        id: 'copyExtensionId',
        label: ExtensionDetailStrings.copyExtensionId(),
      },
    ]
  }
  if (props.menuId === LocalMenuEntryId.ExtensionDetailChangelogContextMenu) {
    return getReadOnlyTextMenuEntries(props.href)
  }
  if (props.menuId === LocalMenuEntryId.ExtensionDetailSizeContextMenu) {
    const { extension } = state
    return getSizeMenuEntries(extension.uri)
  }
  if (props.menuId === LocalMenuEntryId.ExtensionDetailEnableContextMenu) {
    return getEnableMenuEntries()
  }
  if (props.menuId === LocalMenuEntryId.ExtensionDetailDisableContextMenu) {
    return getDisableMenuEntries()
  }
  if (props.menuId === MenuEntryId.ExtensionDetailReadme) {
    return getReadOnlyTextMenuEntries(props.href)
  }
  return [
    {
      args: [],
      command: 'ExtensionDetail.executeCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: ExtensionDetailStrings.copy(),
    },
  ]
}

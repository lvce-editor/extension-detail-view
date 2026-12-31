import { expect, test } from '@jest/globals'
import { MenuEntryId, MenuItemFlags } from '@lvce-editor/constants'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { getMenuEntries2 } from '../src/parts/GetMenuEntries2/GetMenuEntries2.ts'
import * as LocalMenuEntryId from '../src/parts/MenuEntryId/MenuEntryId.ts'

test('returns read-only editing actions for the changelog menu', () => {
  const state = createDefaultState()
  expect(
    getMenuEntries2(state, {
      href: '',
      menuId: LocalMenuEntryId.ExtensionDetailChangelogContextMenu,
    }),
  ).toStrictEqual([
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'cut',
      label: 'Cut',
    },
    {
      args: [],
      command: 'ClipBoard.execCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'paste',
      label: 'Paste',
    },
  ])
})

test('adds copy link for a changelog link', () => {
  const state = createDefaultState()
  expect(
    getMenuEntries2(state, {
      href: 'https://example.com',
      menuId: LocalMenuEntryId.ExtensionDetailChangelogContextMenu,
    }),
  ).toStrictEqual([
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'cut',
      label: 'Cut',
    },
    {
      args: [],
      command: 'ClipBoard.execCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'paste',
      label: 'Paste',
    },
    {
      args: ['https://example.com'],
      command: 'ExtensionDetail.copyReadmeLink',
      flags: MenuItemFlags.None,
      id: 'copyLink',
      label: 'Copy Link',
    },
  ])
})

test('returns copy actions for the extension management menu', () => {
  const state = createDefaultState()
  expect(
    getMenuEntries2(state, {
      menuId: MenuEntryId.ManageExtension,
    }),
  ).toStrictEqual([
    {
      args: [],
      command: 'ExtensionDetail.copyExtensionInfo',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
    {
      args: [],
      command: 'ExtensionDetail.copyExtensionId',
      flags: MenuItemFlags.None,
      id: 'copyExtensionId',
      label: 'Copy Extension ID',
    },
  ])
})

test('returns image actions for the extension icon menu', () => {
  const state = createDefaultState()
  expect(
    getMenuEntries2(state, {
      menuId: MenuEntryId.ExtensionDetailIconContextMenu,
    }),
  ).toStrictEqual([
    {
      args: [],
      command: 'ExtensionDetail.copyImage',
      flags: MenuItemFlags.None,
      id: 'copyImage',
      label: 'Copy Image',
    },
    {
      args: [],
      command: 'ExtensionDetail.copyImageUrl',
      flags: MenuItemFlags.None,
      id: 'copyImage',
      label: 'Copy Image Url',
    },
  ])
})

test('returns read-only editing actions for README text', () => {
  const state = createDefaultState()
  expect(
    getMenuEntries2(state, {
      href: '',
      menuId: MenuEntryId.ExtensionDetailReadme,
      nodeName: 'P',
    }),
  ).toStrictEqual([
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'cut',
      label: 'Cut',
    },
    {
      args: [],
      command: 'ClipBoard.execCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'paste',
      label: 'Paste',
    },
  ])
})

test('adds copy link to README editing actions for a link', () => {
  const state = createDefaultState()
  expect(
    getMenuEntries2(state, {
      href: 'https://example.com',
      menuId: MenuEntryId.ExtensionDetailReadme,
      nodeName: 'A',
    }),
  ).toStrictEqual([
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'cut',
      label: 'Cut',
    },
    {
      args: [],
      command: 'ClipBoard.execCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'paste',
      label: 'Paste',
    },
    {
      args: ['https://example.com'],
      command: 'ExtensionDetail.copyReadmeLink',
      flags: MenuItemFlags.None,
      id: 'copyLink',
      label: 'Copy Link',
    },
  ])
})

test('returns the fallback copy action for an unhandled menu', () => {
  expect(
    getMenuEntries2(createDefaultState(), {
      menuId: MenuEntryId.Explorer,
    }),
  ).toStrictEqual([
    {
      args: [],
      command: 'ExtensionDetail.executeCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
  ])
})

test('returns global and workspace enable actions', () => {
  expect(
    getMenuEntries2(createDefaultState(), {
      menuId: LocalMenuEntryId.ExtensionDetailEnableContextMenu,
    }),
  ).toStrictEqual([
    { args: [], command: 'ExtensionDetail.handleClickEnable', flags: MenuItemFlags.None, id: 'enable', label: 'Enable' },
    {
      args: [],
      command: 'ExtensionDetail.handleClickEnableWorkspace',
      flags: MenuItemFlags.None,
      id: 'enableWorkspace',
      label: 'Enable (Workspace)',
    },
  ])
})

test('returns global and workspace disable actions', () => {
  expect(
    getMenuEntries2(createDefaultState(), {
      menuId: LocalMenuEntryId.ExtensionDetailDisableContextMenu,
    }),
  ).toStrictEqual([
    { args: [], command: 'ExtensionDetail.handleClickDisable', flags: MenuItemFlags.None, id: 'disable', label: 'Disable' },
    {
      args: [],
      command: 'ExtensionDetail.handleClickDisableWorkspace',
      flags: MenuItemFlags.None,
      id: 'disableWorkspace',
      label: 'Disable (Workspace)',
    },
  ])
})

test('returns read-only editing actions and copy url for the size menu', () => {
  const state = {
    ...createDefaultState(),
    extension: {
      ...createDefaultState().extension,
      uri: 'file:///home/user/.vscode/extensions/test.extension-basics',
    },
  }
  expect(
    getMenuEntries2(state, {
      menuId: LocalMenuEntryId.ExtensionDetailSizeContextMenu,
    }),
  ).toStrictEqual([
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'cut',
      label: 'Cut',
    },
    {
      args: [],
      command: 'ClipBoard.execCopy',
      flags: MenuItemFlags.None,
      id: 'copy',
      label: 'Copy',
    },
    {
      args: [],
      command: '',
      flags: MenuItemFlags.Disabled,
      id: 'paste',
      label: 'Paste',
    },
    {
      args: ['file:///home/user/.vscode/extensions/test.extension-basics'],
      command: 'ExtensionDetail.copyReadmeLink',
      flags: MenuItemFlags.None,
      id: 'copyUrl',
      label: 'Copy URL',
    },
    {
      args: [],
      command: 'ExtensionDetail.openFolderInEditor',
      flags: MenuItemFlags.None,
      id: 'openFolderInEditor',
      label: 'Open Folder in LVCE Editor',
    },
  ])
})

test('omits copy url for the size menu when the extension has no uri', () => {
  const state = {
    ...createDefaultState(),
    extension: {
      ...createDefaultState().extension,
      uri: '',
    },
  }
  const entries = getMenuEntries2(state, {
    menuId: LocalMenuEntryId.ExtensionDetailSizeContextMenu,
  })
  expect(entries.map((entry) => entry.id)).toStrictEqual(['cut', 'copy', 'paste', 'openFolderInEditor'])
})

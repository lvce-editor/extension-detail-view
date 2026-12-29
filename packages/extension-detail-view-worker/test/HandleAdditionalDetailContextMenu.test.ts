import { expect, test } from '@jest/globals'
import { MenuEntryId } from '@lvce-editor/constants'
import { createMockRpc } from '@lvce-editor/rpc'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleAdditionalDetailContextMenu from '../src/parts/HandleAdditionalDetailContextMenu/HandleAdditionalDetailContextMenu.ts'
import * as LocalMenuEntryId from '../src/parts/MenuEntryId/MenuEntryId.ts'
import * as MenuWorker from '../src/parts/MenuWorker/MenuWorker.ts'
import * as SizeLinkId from '../src/parts/SizeLinkId/SizeLinkId.ts'

test('handleAdditionalDetailContextMenu calls Menu.show2 and returns state unchanged', async () => {
  const mockRpc = createMockRpc({
    commandMap: {
      'Menu.show2': () => {
        /**/
      },
    },
  })
  MenuWorker.set(mockRpc)

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uid: 123,
  }
  const x = 150
  const y = 250
  const nodeName = 'A'
  const href = 'https://example.com'

  const result = await HandleAdditionalDetailContextMenu.handleAdditionalDetailContextMenu(state, x, y, nodeName, href, '')

  expect(mockRpc.invocations).toStrictEqual([
    [
      'Menu.show2',
      state.uid,
      MenuEntryId.ExtensionDetailReadme,
      x,
      y,
      {
        href,
        menuId: MenuEntryId.ExtensionDetailReadme,
        nodeName,
      },
    ],
  ])
  expect(result).toBe(state)
})

test('handleAdditionalDetailContextMenu passes correct coordinates to Menu.show2', async () => {
  const mockRpc = createMockRpc({
    commandMap: {
      'Menu.show2': () => {
        /**/
      },
    },
  })
  MenuWorker.set(mockRpc)

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uid: 456,
  }
  const x = 300
  const y = 400
  const nodeName = 'IMG'
  const href = '/image.png'

  await HandleAdditionalDetailContextMenu.handleAdditionalDetailContextMenu(state, x, y, nodeName, href, '')

  expect(mockRpc.invocations).toStrictEqual([
    [
      'Menu.show2',
      state.uid,
      MenuEntryId.ExtensionDetailReadme,
      x,
      y,
      {
        href,
        menuId: MenuEntryId.ExtensionDetailReadme,
        nodeName,
      },
    ],
  ])
})

test('handleAdditionalDetailContextMenu returns state regardless of nodeName and href', async () => {
  const mockRpc = createMockRpc({
    commandMap: {
      'Menu.show2': () => {
        /**/
      },
    },
  })
  MenuWorker.set(mockRpc)

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    name: 'Test Extension',
    uid: 789,
  }

  const result1 = await HandleAdditionalDetailContextMenu.handleAdditionalDetailContextMenu(state, 100, 200, 'A', 'https://example.com', '')
  const result2 = await HandleAdditionalDetailContextMenu.handleAdditionalDetailContextMenu(state, 100, 200, 'IMG', '/image.png', '')

  expect(result1).toBe(state)
  expect(result2).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    [
      'Menu.show2',
      state.uid,
      MenuEntryId.ExtensionDetailReadme,
      100,
      200,
      {
        href: 'https://example.com',
        menuId: MenuEntryId.ExtensionDetailReadme,
        nodeName: 'A',
      },
    ],
    [
      'Menu.show2',
      state.uid,
      MenuEntryId.ExtensionDetailReadme,
      100,
      200,
      {
        href: '/image.png',
        menuId: MenuEntryId.ExtensionDetailReadme,
        nodeName: 'IMG',
      },
    ],
  ])
})

test('handleAdditionalDetailContextMenu opens the size menu for the size link', async () => {
  const mockRpc = createMockRpc({
    commandMap: {
      'Menu.show2': () => {
        /**/
      },
    },
  })
  MenuWorker.set(mockRpc)

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uid: 321,
  }

  const result = await HandleAdditionalDetailContextMenu.handleAdditionalDetailContextMenu(state, 10, 20, 'A', '', SizeLinkId.SizeLinkId)

  expect(mockRpc.invocations).toStrictEqual([
    [
      'Menu.show2',
      state.uid,
      LocalMenuEntryId.ExtensionDetailSizeContextMenu,
      10,
      20,
      {
        menuId: LocalMenuEntryId.ExtensionDetailSizeContextMenu,
      },
    ],
  ])
  expect(result).toBe(state)
})

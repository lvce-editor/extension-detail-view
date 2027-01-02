import type { Test } from '@lvce-editor/test-with-playwright'
import { openChangelog } from '../test/OpenChangelog.ts'

export const test: Test = async ({ ClipBoard, Command, ContextMenu, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await ClipBoard.enableMemoryClipBoard()
  const extensionUri = import.meta.resolve('../fixtures/extension-changelog')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await openChangelog({ expect, ExtensionDetail, Locator })

  // act
  await Command.execute('ExtensionDetail.handleChangelogContextMenu', 0, 0, 'https://example.com')
  await ContextMenu.selectItem('Copy Link')

  // assert
  const menu = Locator('.Menu')
  await expect(menu).toBeHidden()

  // act
  await Command.execute('ExtensionDetail.handleChangelogContextMenu', 0, 0, 'https://example.com')

  // assert
  await expect(menu).toBeVisible()
  const menuItems = Locator('.MenuItem')
  await expect(menuItems).toHaveCount(4)
}

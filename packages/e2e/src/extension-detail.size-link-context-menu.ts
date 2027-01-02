import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.size-link-context-menu'

export const test: Test = async ({ ClipBoard, ContextMenu, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await ClipBoard.enableMemoryClipBoard()
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.extension-basics')
  const sizeLink = Locator('#ExtensionDetailSizeLink')
  await expect(sizeLink).toBeVisible()

  // act
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Dispatch an actual DOM contextmenu event for browser coverage.
  await sizeLink.dispatchEvent('contextmenu', { bubbles: true, cancelable: true } as unknown as string)

  // assert
  const menuItems = Locator('.MenuItem')
  await expect(menuItems).toHaveCount(5)
  const cut = menuItems.nth(0)
  const copy = menuItems.nth(1)
  const paste = menuItems.nth(2)
  const copyUrl = menuItems.nth(3)
  const openFolder = menuItems.nth(4)
  await expect(cut).toHaveText('Cut')
  await expect(copy).toHaveText('Copy')
  await expect(paste).toHaveText('Paste')
  await expect(copyUrl).toHaveText('Copy URL')
  await expect(openFolder).toHaveText('Open Folder in LVCE Editor')

  // act
  await ContextMenu.selectItem('Copy URL')

  // assert
  await ClipBoard.shouldHaveText(extensionUri)
}

import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.size-link-open-folder'

export const test: Test = async ({ Command, ContextMenu, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.extension-basics')
  const sizeLink = Locator('#ExtensionDetailSizeLink')
  await expect(sizeLink).toBeVisible()
  const previousWorkspaceUri = await Command.execute('Workspace.getUri')

  // act
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Dispatch an actual DOM contextmenu event for browser coverage.
  await sizeLink.dispatchEvent('contextmenu', { bubbles: true, cancelable: true } as unknown as string)
  // wait for the menu to render before selecting, as the context menu is created asynchronously
  const openFolderItem = Locator('.MenuItem').nth(4)
  await expect(openFolderItem).toHaveText('Open Folder in LVCE Editor')
  await ContextMenu.selectItem('Open Folder in LVCE Editor')

  // assert
  // The workspace is the extension folder, so the explorer lists its four files.
  const treeItems = Locator('.TreeItem')
  try {
    await expect(treeItems).toHaveCount(4)
  } catch (error) {
    // diagnostic: record which workspace the action actually produced
    const actualWorkspaceUri = await Command.execute('Workspace.getUri')
    throw new Error(`Open Folder did not list the extension files. Workspace is ${actualWorkspaceUri}, expected ${extensionUri}. ${String(error)}`)
  }

  // cleanup: reused pages keep the workspace, so restore the one from before the test
  await Command.execute('Workspace.setUri', previousWorkspaceUri)
  const restoredWorkspaceUri = await Command.execute('Workspace.getUri')
  if (restoredWorkspaceUri !== previousWorkspaceUri) {
    throw new Error(`Expected workspace ${previousWorkspaceUri} to be restored but got ${restoredWorkspaceUri}`)
  }
}

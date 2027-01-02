import type { Test } from '@lvce-editor/test-with-playwright'
import { openChangelog } from '../test/OpenChangelog.ts'

export const test: Test = async ({ Command, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-changelog')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await openChangelog({ expect, ExtensionDetail, Locator })

  // act
  await Command.execute('ExtensionDetail.handleChangelogContextMenu', 0, 0, 'https://example.com')

  // assert
  const menuItems = Locator('.MenuItem')
  await expect(menuItems).toHaveCount(4)

  // act
  await Command.execute('ExtensionDetail.handleChangelogContextMenu', 0, 0, '')

  // assert
  await expect(menuItems).toHaveCount(3)
  const lastItem = menuItems.nth(2)
  await expect(lastItem).toHaveText('Paste')
}

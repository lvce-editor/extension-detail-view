import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.changelog-markdown-structure'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-changelog')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-changelog')

  await ExtensionDetail.selectChangelog()

  // assert
  const changelog = Locator('.ExtensionDetailPanel.Changelog')
  const locatorLocator = changelog.locator('h1')
  await expect(locatorLocator).toHaveText('Changes')
  const changes = changelog.locator('li')
  const first = changes.nth(0)
  const second = changes.nth(1)
  await expect(changes).toHaveCount(2)
  await expect(first).toHaveText('Change 1')
  await expect(second).toHaveText('Change 2')
}

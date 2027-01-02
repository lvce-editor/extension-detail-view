import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.tabs-changelog-selection'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  await ExtensionDetail.selectChangelog()

  // assert
  const details = Locator('.ExtensionDetailTab[name="Details"]')
  const features = Locator('.ExtensionDetailTab[name="Features"]')
  const changelog = Locator('.ExtensionDetailTab[name="Changelog"]')
  await expect(details).toHaveAttribute('aria-selected', 'false')
  await expect(features).toHaveAttribute('aria-selected', 'false')
  await expect(changelog).toHaveAttribute('aria-selected', 'true')
}

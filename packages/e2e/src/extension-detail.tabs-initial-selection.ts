import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.tabs-initial-selection'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  // assert
  const details = Locator('.ExtensionDetailTab[name="Details"]')
  const features = Locator('.ExtensionDetailTab[name="Features"]')
  const changelog = Locator('.ExtensionDetailTab[name="Changelog"]')
  await expect(details).toHaveAttribute('aria-selected', 'true')
  await expect(features).toHaveAttribute('aria-selected', 'false')
  await expect(changelog).toHaveAttribute('aria-selected', 'false')
}

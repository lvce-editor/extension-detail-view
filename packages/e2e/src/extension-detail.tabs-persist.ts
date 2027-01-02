import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.tabs-persist'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  await ExtensionDetail.selectFeatures()
  await ExtensionDetail.selectChangelog()

  // assert
  const tabs = Locator('.ExtensionDetailTabs')
  await expect(tabs).toBeVisible()
  const extensiondetailtabLocator = tabs.locator('.ExtensionDetailTab')
  await expect(extensiondetailtabLocator).toHaveCount(3)
}

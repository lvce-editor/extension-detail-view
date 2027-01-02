import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.extensions-changed-keeps-features-tab'

export const test: Test = async ({ Command, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.extension-basics')
  await ExtensionDetail.selectFeatures()
  await ExtensionDetail.openFeature('Commands')
  const features = Locator('.ExtensionDetailTab[name="Features"]')
  await expect(features).toHaveAttribute('aria-selected', 'true')

  // act
  // e.g. after the extension has been enabled or disabled
  await Command.execute('ExtensionDetail.handleExtensionsChanged')

  // assert
  const details = Locator('.ExtensionDetailTab[name="Details"]')
  await expect(details).toHaveAttribute('aria-selected', 'false')
  await expect(features).toHaveAttribute('aria-selected', 'true')
  const selectedFeature = Locator('.FeaturesList .FeatureSelected')
  await expect(selectedFeature).toHaveCount(1)
  await expect(selectedFeature).toHaveText('Commands')
}

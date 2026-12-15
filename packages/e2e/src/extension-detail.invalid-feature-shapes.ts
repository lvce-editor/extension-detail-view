import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.invalid-feature-shapes'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-invalid-feature-shapes')
  await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-invalid-feature-shapes')

  // assert

  // assert
  const detailView = Locator('.ExtensionDetail')
  await expect(detailView).toBeVisible()
  const featuresTab = Locator('.ExtensionDetailTab[name="Features"]')
  await expect(featuresTab).toBeVisible()

  // act
  await ExtensionDetail.selectFeatures()

  // assert
  const features = Locator('.FeaturesList > button.Feature')
  await expect(features).toHaveCount(2)
  const feature0 = features.nth(0)
  await expect(feature0).toHaveText('Data Collection')
  const feature1 = features.nth(1)
  await expect(feature1).toHaveText('Security')
}

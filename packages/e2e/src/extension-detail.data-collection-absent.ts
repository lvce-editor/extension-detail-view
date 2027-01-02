import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.data-collection-absent'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-basics'))

  // act
  await ExtensionDetail.open('test.extension-basics')
  await ExtensionDetail.selectFeatures()

  // assert
  const features = Locator('.FeaturesList')
  await expect(features).toHaveAttribute('role', 'tablist')
  const dataCollectionFeature = Locator('.FeaturesList .Feature[name="DataCollection"]')
  await expect(dataCollectionFeature).toHaveCount(0)
  const securityFeature = Locator('.FeaturesList .Feature[name="Security"]')
  await expect(securityFeature).toHaveCount(1)
}

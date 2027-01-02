import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.feature-webviews-multiple'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-webviews-multiple')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.webviews-test')
  await ExtensionDetail.selectFeatures()

  // act
  await ExtensionDetail.openFeature('WebViews')

  // assert
  const features = Locator('.FeatureWebView')
  await expect(features).toHaveCount(3)
  const definitions = Locator('.FeatureWebView .DefinitionListItem')
  const headings = Locator('.FeatureWebView .DefinitionListItemHeading')
  const values = Locator('.FeatureWebView .DefinitionListItemValue')
  for (const [view, id] of ['builtin.test-webviews-1', 'builtin.test-webviews-2', 'builtin.test-webviews-3'].entries()) {
    const idIndex = view * 4
    const idDefinition = definitions.nth(idIndex)
    const idHeading = headings.nth(idIndex)
    const idValue = values.nth(idIndex)
    await expect(idDefinition).toBeVisible()
    await expect(idHeading).toHaveText('ID')
    await expect(idValue).toHaveText(id)
  }
}

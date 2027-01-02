import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.feature-json-validation-table-alignment'

// Requires the extensions view, extension host, and the extension data fixture used by this case.
export const skip = 1

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-json-validation')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.json-validation-test')
  await ExtensionDetail.selectFeatures()

  await ExtensionDetail.openFeature('JsonValidation')

  // assert
  const table = Locator('.FeatureContent .Table')
  const heading = table.locator('th').nth(0)
  const cell = table.locator('tbody td').nth(0)
  await expect(heading).toHaveCSS('padding-left', '10px')
  await expect(cell).toHaveCSS('padding-left', '10px')
}

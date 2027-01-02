import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.feature-json-validation-schema-link-not-found'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-json-validation-schema-link-not-found')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.json-validation-schema-link-not-found')
  await ExtensionDetail.selectFeatures()

  // act
  await ExtensionDetail.openFeature('JsonValidation')

  // assert
  const heading = Locator('.FeatureContent h1')
  await expect(heading).toBeVisible()
  await expect(heading).toHaveText('Json Validation')
  const commandsTable = Locator('.FeatureContent .Table')
  await expect(commandsTable).toBeVisible()
  const cell2 = commandsTable.locator('tbody td').nth(1)
  await expect(cell2).toHaveText('./not-found.json')
  await expect(cell2).toHaveClass('TableCellInvalid')
  await expect(cell2).toHaveAttribute('title', 'Schema not found')
  const link = cell2.locator('a')
  await expect(link).toBeVisible()
  await expect(link).toHaveCSS('color', 'rgb(55, 148, 255)')
}

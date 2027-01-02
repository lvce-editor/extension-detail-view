import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.feature-json-validation-schema-link-invalid'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-json-validation-schema-link-invalid')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.json-validation-schema-link-invalid')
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
  await expect(cell2).toHaveText('...')
  await expect(cell2).toHaveAttribute('title', 'Invalid link')
  const link = cell2.locator('a')
  await expect(link).toBeHidden()
}

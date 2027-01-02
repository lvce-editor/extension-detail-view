import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.feature-json-validation-invalid'

// Requires the extensions view, extension host, and the extension data fixture used by this case.
export const skip = 1

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-json-validation-invalid')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.json-validation-test')
  await ExtensionDetail.selectFeatures()

  // act
  await ExtensionDetail.openFeature('JsonValidation')

  // assert
  const heading = Locator('.FeatureContent h1')
  await expect(heading).toBeVisible()
  await expect(heading).toHaveText('Json Validation')
  const commandsTable = Locator('.FeatureContent .Table')
  await expect(commandsTable).toBeVisible()
  const heading1 = commandsTable.locator('th').nth(0)
  await expect(heading1).toHaveText('File Match')
  const heading2 = commandsTable.locator('th').nth(1)
  await expect(heading2).toHaveText('Schema')
  const cell1 = commandsTable.locator('tbody td').nth(0)
  await expect(cell1).toHaveText('*.test.json')
  const cell2 = commandsTable.locator('tbody td').nth(1)
  await expect(cell2).toHaveText('test://schema.json')
}

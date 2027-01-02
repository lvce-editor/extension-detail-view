import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.installation-code-values'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  // assert
  const installation = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue)')
  const codeValues = installation.locator('code.MoreInfoEntryValue')
  const identifier = codeValues.nth(0)
  const version = codeValues.nth(1)
  await expect(codeValues).toHaveCount(2)
  await expect(identifier).toHaveText('test.extension-basics')
  await expect(version).toHaveText('n/a')
}

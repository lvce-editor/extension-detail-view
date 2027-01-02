import type { Test } from '@lvce-editor/test-with-playwright'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-created-valid')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-created-valid')

  // assert
  const additionalDetails = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue)')
  await expect(additionalDetails).toBeVisible()
  const moreInfoEntryKey = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryKey').nth(2)
  await expect(moreInfoEntryKey).toHaveText('Created')
  const moreInfoEntryValue = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryValue').nth(2)
  await expect(moreInfoEntryValue).toContainText('ago')
}

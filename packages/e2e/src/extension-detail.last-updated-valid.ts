import type { Test } from '@lvce-editor/test-with-playwright'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-last-updated-valid')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-last-updated-valid')

  // assert
  const additionalDetails = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue)')
  await expect(additionalDetails).toBeVisible()
  const moreInfoEntryKey = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryKey').nth(2)
  await expect(moreInfoEntryKey).toHaveText('Last Updated')
  const moreInfoEntryValue = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryValue').nth(2)
  await expect(moreInfoEntryValue).toHaveText('2 years ago')
}

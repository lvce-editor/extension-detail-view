import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.last-updated-valid-seconds'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-last-updated-seconds')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-last-updated-seconds')

  // assert
  const additionalDetails = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue)')
  await expect(additionalDetails).toBeVisible()
  const lastUpdatedKey = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryKey').nth(2)
  const lastUpdatedValue = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryValue').nth(2)
  await expect(lastUpdatedKey).toHaveText('Last Updated')
  await expect(lastUpdatedValue).toHaveText('2 years ago')
}

import type { Test } from '@lvce-editor/test-with-playwright'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  // assert
  const additionalDetails = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue)')
  await expect(additionalDetails).toBeVisible()
  const moreInfoEntryKey = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryKey').nth(3)
  await expect(moreInfoEntryKey).toHaveText('Size')
  const moreInfoEntryValue = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryValue').nth(3)
  await expect(moreInfoEntryValue).toHaveText('0 B')
  await expect(moreInfoEntryValue).toHaveClass('Link')
  await expect(moreInfoEntryValue).toHaveAttribute('tabIndex', '0')
}

import type { Test } from '@lvce-editor/test-with-playwright'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.extension-basics')

  // act
  await ExtensionDetail.hideSizeLink()

  // assert
  const additionalDetails = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue)')
  await expect(additionalDetails).toBeVisible()
  const moreInfoEntry = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntry').nth(3)
  await expect(moreInfoEntry).toBeHidden()
}

import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.marketplace-row-order'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  // assert
  const keys = Locator('.AdditionalDetailsEntry:has(> .MoreInfo):not(:has(> .MoreInfo code.MoreInfoEntryValue)) .MoreInfoEntryKey')
  const published = keys.nth(0)
  const lastReleased = keys.nth(1)
  await expect(keys).toHaveCount(2)
  await expect(published).toHaveText('Published')
  await expect(lastReleased).toHaveText('Last Released')
}

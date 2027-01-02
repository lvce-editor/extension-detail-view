import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.marketplace-row-stripes'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  // assert
  const rows = Locator('.AdditionalDetailsEntry:has(> .MoreInfo):not(:has(> .MoreInfo code.MoreInfoEntryValue)) .MoreInfoEntry')
  const first = rows.nth(0)
  const second = rows.nth(1)
  await expect(first).toHaveAttribute('class', 'MoreInfoEntry MoreInfoEntryOdd')
  await expect(second).toHaveAttribute('class', 'MoreInfoEntry')
}

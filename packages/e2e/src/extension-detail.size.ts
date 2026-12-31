import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.size'

export const test: Test = async ({ expect, ExtensionDetail, Locator }) => {
  await ExtensionDetail.open('builtin.theme-atom-one-dark')

  const size = Locator('.AdditionalDetailsEntry:has(> .MoreInfo code.MoreInfoEntryValue) .MoreInfoEntryValue').nth(4)
  await expect(size).toHaveText('40.6 kB')
}

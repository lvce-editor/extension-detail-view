import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.installation-heading'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  // assert
  const heading = Locator('.AdditionalDetailsTitle').nth(0)
  await expect(heading).toBeVisible()
  await expect(heading).toHaveText('Installation')
}

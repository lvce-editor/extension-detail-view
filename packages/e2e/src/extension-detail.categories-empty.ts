import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.categories-empty'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-no-readme')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-no-readme')

  // assert
  const detailView = Locator('.ExtensionDetail')
  await expect(detailView).toBeVisible()
  const categories = detailView.locator('.Category')
  await expect(categories).toHaveCount(0)
}

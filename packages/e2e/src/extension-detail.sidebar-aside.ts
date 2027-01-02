import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.sidebar-aside'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-basics')

  // assert
  const aside = Locator('aside.Aside')
  await expect(aside).toBeVisible()
  const additionaldetailsLocator = aside.locator('.AdditionalDetails')
  await expect(additionaldetailsLocator).toHaveCount(1)
}

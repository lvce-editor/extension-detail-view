import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.disable-extension-error'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-enable-error')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.extension-enable-error')

  // act
  await ExtensionDetail.handleClickDisable()

  // assert
  const extensionName = Locator('.ExtensionDetailName')
  await expect(extensionName).toHaveText('Test')
}

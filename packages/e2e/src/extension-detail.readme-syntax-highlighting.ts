import type { Test } from '@lvce-editor/test-with-playwright'

// Requires the extensions view, extension host, and the extension data fixture used by this case.
export const skip = 1

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-readme-syntax-highlighting')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-readme-syntax-highlighting')

  // assert
  const keyword = Locator('.ExtensionDetail .Markdown pre .Token.Keyword')
  await expect(keyword).toHaveText('const')
}

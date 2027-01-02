import type { Test } from '@lvce-editor/test-with-playwright'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-restore-scroll-position')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.restore-scroll-position')
  const detailView = Locator('.ExtensionDetail')
  await expect(detailView).toBeVisible()
  const markdown = Locator('.Markdown')
  await expect(markdown).toBeVisible()
  await ExtensionDetail.handleScroll(10)
  await ExtensionDetail.selectTab('Features')

  // act
  await ExtensionDetail.selectTab('Details')

  // assert
  await expect(markdown).toBeVisible()
  // await expect(markdown).toHaveJSProperty('scrollTop', 10)
}

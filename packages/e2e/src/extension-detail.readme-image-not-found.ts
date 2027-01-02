import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.readme-image-not-found'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-readme-image-not-found')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.extension-readme-image-not-found')

  // assert
  const detailView = Locator('.ExtensionDetail')
  await expect(detailView).toBeVisible()
  const markDown = Locator('.Markdown')
  await expect(markDown).toBeVisible()
  await expect(markDown).toContainText('test readme')
  const image = markDown.locator('img[src="./not-found.png"]')
  await ExtensionDetail.handleMarkdownImageError('./not-found.png')
  const imageError = markDown.locator('.MarkdownImageError')
  await expect(imageError).toBeVisible()
  const maskiconwarningLocator = imageError.locator('.MaskIconWarning')
  await expect(maskiconwarningLocator).toBeVisible()
  await expect(imageError).toHaveText('Image cannot be loaded: ./not-found.png')
  await expect(image).toHaveCount(0)
}

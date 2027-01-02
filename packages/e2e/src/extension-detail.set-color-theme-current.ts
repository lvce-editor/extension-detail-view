import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.set-color-theme-current'

// Requires the extensions view, extension host, and the extension data fixture used by this case.
export const skip = 1

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-detail-slime-theme')
  await using _extension = await Extension.addWebExtension(extensionUri)

  // act
  await ExtensionDetail.open('test.slime-theme-test')
  await ExtensionDetail.selectFeatures()
  await ExtensionDetail.handleClickSetColorTheme()

  // assert

  // assert
  const setColorThemeButton = Locator('.Button[name="SetColorTheme"]')
  await expect(setColorThemeButton).toBeHidden()
}

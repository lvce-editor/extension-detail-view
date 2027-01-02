import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.set-color-theme'

// Requires the extensions view, extension host, and the extension data fixture used by this case.
export const skip = 1

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-detail-theme')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.theme-test')
  await ExtensionDetail.selectFeatures()
  const setColorThemeButton = Locator('.Button[name="SetColorTheme"]')
  await expect(setColorThemeButton).toBeVisible()

  // act
  await ExtensionDetail.handleClickSetColorTheme()

  // assert
  const activityBar = Locator('.ActivityBar')
  await expect(activityBar).toHaveCSS('background-color', 'rgb(255, 165, 0)')
}

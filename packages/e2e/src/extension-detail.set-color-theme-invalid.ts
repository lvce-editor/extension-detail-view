import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.set-color-theme-invalid'

// Requires the extensions view, extension host, and the extension data fixture used by this case.
export const skip = 1

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-detail-theme-invalid')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.theme-test')
  await ExtensionDetail.selectFeatures()
  const setColorThemeButton = Locator('.Button[name="SetColorTheme"]')
  await expect(setColorThemeButton).toBeVisible()

  // act
  // eslint-disable-next-line e2e/require-assertion-after-last-action -- the error dialog cannot be observed until alerts are mocked (see TODO); the test is skipped
  await ExtensionDetail.handleClickSetColorTheme()

  // assert

  // TODO mock alert dialog
  // TODO verify that error dialog has been shown
}

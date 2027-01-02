import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.preview-color-theme'

// Requires the extensions view, extension host, and the extension data fixture used by this case.
export const skip = 1

export const test: Test = async ({ ColorTheme, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const slimeExtensionUri = import.meta.resolve('../fixtures/extension-detail-slime-theme')
  const extensionUri = import.meta.resolve('../fixtures/extension-detail-theme')
  await using _extension = await Extension.addWebExtension(slimeExtensionUri)
  await using _extension2 = await Extension.addWebExtension(extensionUri)
  await ColorTheme.setColorTheme('slime-theme')
  await ExtensionDetail.open('test.theme-test')
  await ExtensionDetail.handleClickDisable()
  const enableButton = Locator('.ExtensionDetail [name="Enable"]')
  await expect(enableButton).toBeVisible()
  const activityBar = Locator('.ActivityBar')
  await expect(activityBar).toHaveCSS('background-color', 'rgb(132, 204, 22)')

  // act
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Preserve this legacy Locator action until e2e commands replace it.
  await enableButton.hover()

  // assert
  await expect(activityBar).toHaveCSS('background-color', 'rgb(255, 165, 0)')

  // act
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- Preserve this legacy Locator action until e2e commands replace it.
  await Locator('.ExtensionDetail').hover()

  // assert
  await expect(activityBar).toHaveCSS('background-color', 'rgb(132, 204, 22)')
}

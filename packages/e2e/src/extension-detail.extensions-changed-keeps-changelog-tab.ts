import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.extensions-changed-keeps-changelog-tab'

export const test: Test = async ({ Command, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/extension-basics')
  await using _extension = await Extension.addWebExtension(extensionUri)
  await ExtensionDetail.open('test.extension-basics')
  await ExtensionDetail.selectChangelog()
  const changelog = Locator('.ExtensionDetailTab[name="Changelog"]')
  await expect(changelog).toHaveAttribute('aria-selected', 'true')

  // act
  // e.g. after the extension has been enabled or disabled
  await Command.execute('ExtensionDetail.handleExtensionsChanged')

  // assert
  const details = Locator('.ExtensionDetailTab[name="Details"]')
  await expect(details).toHaveAttribute('aria-selected', 'false')
  await expect(changelog).toHaveAttribute('aria-selected', 'true')
}

import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [], type: 'success' })

  // assert
  const extensionDetailTab = Locator('.ExtensionDetailTab[name="Changelog"]')
  await expect(extensionDetailTab).toBeVisible()
  const extensionDetailTab2 = Locator('.ExtensionDetailTab[name="Changelog"]')
  await expect(extensionDetailTab2).toHaveAttribute('aria-selected', 'true')
}

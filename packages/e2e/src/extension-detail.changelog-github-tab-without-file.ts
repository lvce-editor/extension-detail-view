import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openGithubChangelog({ Extension, ExtensionDetail }, { body: [], type: 'success' })

  // assert
  const extensionDetailTab = Locator('.ExtensionDetailTab[name="Changelog"]')
  await expect(extensionDetailTab).toBeVisible()
  const extensionDetailTab2 = Locator('.ExtensionDetailTab[name="Changelog"]')
  await expect(extensionDetailTab2).toHaveAttribute('aria-selected', 'true')
}

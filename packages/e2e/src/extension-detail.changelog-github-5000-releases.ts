import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { releaseCount: 5000, type: 'generated' })

  // assert
  const changelog = Locator('.Changelog h1')
  await expect(changelog).toHaveCount(100)
  const changelog2 = Locator('.Changelog')
  await expect(changelog2).toContainText('Showing the newest 100 GitHub releases')
  const changelog3 = Locator('.Changelog')
  await expect(changelog3).toContainText('Version 5000')
  const changelog4 = Locator('.Changelog')
  await expect(changelog4).toContainText('Version 4901')
}

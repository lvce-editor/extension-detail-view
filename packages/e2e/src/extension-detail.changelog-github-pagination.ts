import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { releaseCount: 101, type: 'generated' })

  // assert
  const changelog = Locator('.Changelog h1')
  await expect(changelog).toHaveCount(100)
  const changelog2 = Locator('.Changelog')
  await expect(changelog2).toContainText('Older releases are not displayed')
}

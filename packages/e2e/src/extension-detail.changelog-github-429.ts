import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openGithubChangelog({ Extension, ExtensionDetail }, { status: 429, type: 'response' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('GitHub API rate limit exceeded. Please try again later.')
}

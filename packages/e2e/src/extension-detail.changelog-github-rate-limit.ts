import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog(
    { ExtensionDetail },
    {
      body: { message: 'API rate limit exceeded' },
      headers: { 'x-ratelimit-remaining': '0' },
      status: 403,
      type: 'response',
    },
  )

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('GitHub API rate limit exceeded. Please try again later.')
}

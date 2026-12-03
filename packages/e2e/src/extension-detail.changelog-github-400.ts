import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openGithubChangelog({ Extension, ExtensionDetail }, { body: { message: 'Bad request' }, status: 400, type: 'response' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('GitHub rejected the releases request (400 Bad Request): Bad request.')
}

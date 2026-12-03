import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openGithubChangelog({ Extension, ExtensionDetail }, { body: { message: 'Internal Server Error' }, status: 500, type: 'response' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('GitHub is temporarily unavailable (server error 500).')
}

import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openGithubChangelog(
    { Extension, ExtensionDetail },
    { body: [createRelease()], type: 'success' },
    'extension-github-releases-object',
    'test.extension-github-releases-object',
  )

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('Version 1.0.0')
}

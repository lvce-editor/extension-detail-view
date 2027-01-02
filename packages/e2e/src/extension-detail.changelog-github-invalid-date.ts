import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease({ published_at: 'not-a-date' })], type: 'success' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('Publication date unavailable')
}

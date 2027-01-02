import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease({ name: null, tag_name: 'v2.0.0' })], type: 'success' })

  // assert
  const changelog = Locator('.Changelog h1')
  await expect(changelog).toContainText('v2.0.0')
}

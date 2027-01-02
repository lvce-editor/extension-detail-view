import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases-object'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease()], type: 'success' }, 'test.extension-github-releases-object')

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('Version 1.0.0')
}

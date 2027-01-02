import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease({ html_url: 'javascript:alert(1)' })], type: 'success' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('GitHub returned invalid release data.')
}

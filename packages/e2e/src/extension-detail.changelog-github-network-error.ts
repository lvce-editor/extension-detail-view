import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { message: 'connection refused', type: 'network-error' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('GitHub is not reachable. Check your connection and try again.')
}

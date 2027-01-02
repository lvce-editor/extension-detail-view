import type { Test } from '@lvce-editor/test-with-playwright'
import { openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: { message: 'Not Found' }, status: 404, type: 'response' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('The GitHub repository could not be found or is not publicly reachable.')
}

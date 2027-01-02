import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))
  // eslint-disable-next-line e2e/no-nondeterministic-values -- the changelog shows the publish date relative to now, so the input has to be relative to the current time
  const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease({ published_at: twoDaysAgo })], type: 'success' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('Version 1.0.0')
  const changelog2 = Locator('.Changelog')
  await expect(changelog2).toContainText('Published 2 days ago')
  const changelog3 = Locator('.Changelog')
  await expect(changelog3).toContainText('Fixed an important bug.')
}

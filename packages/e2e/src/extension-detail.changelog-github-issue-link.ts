import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))
  const issueUrl = 'https://github.com/lvce-editor/eslint/pull/82'

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease({ body: `Fixed an important bug in ${issueUrl}` })], type: 'success' })

  // assert
  const issueLink = Locator(`.Changelog a[href="${issueUrl}"]`)
  await expect(issueLink).toHaveText('#82')
  await expect(issueLink).toHaveAttribute('href', issueUrl)
}

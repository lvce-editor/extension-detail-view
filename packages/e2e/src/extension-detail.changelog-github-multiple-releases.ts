import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog(
    { ExtensionDetail },
    { body: [createRelease(), createRelease({ name: 'Version 0.9.0', tag_name: 'v0.9.0' })], type: 'success' },
  )

  // assert
  const releaseHeadings = Locator('.Changelog .Markdown > h1')
  await expect(releaseHeadings).toHaveCount(2)
  const selectedReleaseHeading = releaseHeadings.nth(1)
  await expect(selectedReleaseHeading).toBeVisible()
}

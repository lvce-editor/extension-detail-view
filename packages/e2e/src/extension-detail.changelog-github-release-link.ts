import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease()], type: 'success' })

  // assert
  const link = Locator('.Changelog h1 a')
  await expect(link).toHaveAttribute('href', 'https://github.com/test-owner/test-repository/releases/tag/v1.0.0')
  await expect(link).toHaveAttribute('target', '_blank')
}

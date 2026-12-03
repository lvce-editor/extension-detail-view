import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openGithubChangelog({ Extension, ExtensionDetail }, { body: [createRelease()], type: 'success' })

  // assert
  const link = Locator('.Changelog h1 a')
  await expect(link).toHaveAttribute('href', 'https://github.com/test-owner/test-repository/releases/tag/v1.0.0')
  await expect(link).toHaveAttribute('target', '_blank')
}

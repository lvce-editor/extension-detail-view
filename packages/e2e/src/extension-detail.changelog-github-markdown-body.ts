import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openGithubChangelog(
    { Extension, ExtensionDetail },
    { body: [createRelease({ body: '[Important details](https://example.com)' })], type: 'success' },
  )

  // assert
  const bodyLink = Locator('.Changelog a').nth(1)
  await expect(bodyLink).toHaveText('Important details')
  await expect(bodyLink).toHaveAttribute('href', 'https://example.com')
}

import type { Test } from '@lvce-editor/test-with-playwright'
import { createRelease, openGithubChangelog } from './_GithubReleaseTest.js'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-github-releases'))
  const downloadUrl = 'https://github.com/test-owner/test-repository/releases/download/v1.0.0/extension-v1.0.0.tar.br'
  const asset = {
    browser_download_url: downloadUrl,
    download_count: 12,
    name: 'extension-v1.0.0.tar.br',
    size: 535_000,
  }

  // act
  await openGithubChangelog({ ExtensionDetail }, { body: [createRelease({ assets: [asset] })], type: 'success' })

  // assert
  const changelog = Locator('.Changelog')
  await expect(changelog).toContainText('Assets (1)')
  const changelog2 = Locator('.Changelog')
  await expect(changelog2).toContainText('535 kB · 12 downloads')
  const assetLink = Locator('.Changelog a').nth(1)
  await expect(assetLink).toHaveText('extension-v1.0.0.tar.br')
  await expect(assetLink).toHaveAttribute('href', downloadUrl)
  await expect(assetLink).toHaveAttribute('target', '_blank')
}

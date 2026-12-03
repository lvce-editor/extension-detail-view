// @ts-check

/**
 * @typedef {import('@lvce-editor/test-with-playwright').TestApi} TestApi
 * @typedef {Parameters<TestApi['ExtensionDetail']['mockGithubApi']>[0]} MockGithubApiOptions
 */

/**
 * @param {Readonly<Record<string, unknown>>} [overrides]
 * @returns {Readonly<Record<string, unknown>>}
 */
export const createRelease = (overrides = {}) => {
  return {
    assets: [],
    body: 'Fixed an important bug.',
    html_url: 'https://github.com/test-owner/test-repository/releases/tag/v1.0.0',
    name: 'Version 1.0.0',
    published_at: '2026-01-02T03:04:05Z',
    tag_name: 'v1.0.0',
    ...overrides,
  }
}

/**
 * @param {Pick<TestApi, 'Extension' | 'ExtensionDetail'>} api
 * @param {MockGithubApiOptions} options
 * @param {string} [fixture]
 * @param {string} [extensionId]
 */
export const openGithubChangelog = async (api, options, fixture = 'extension-github-releases', extensionId = 'test.extension-github-releases') => {
  // arrange
  const extensionUri = import.meta.resolve(`../fixtures/${fixture}`)
  await api.Extension.addWebExtension(extensionUri)
  await api.ExtensionDetail.open(extensionId)
  await api.ExtensionDetail.mockGithubApi(options)

  // act
  await api.ExtensionDetail.selectChangelog()
}

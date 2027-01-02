import type { TestApi } from '@lvce-editor/test-with-playwright'

type ChangelogTestApi = Pick<TestApi, 'expect' | 'ExtensionDetail' | 'Locator'>

export const openChangelog = async (api: ChangelogTestApi): Promise<void> => {
  // act
  await api.ExtensionDetail.open('test.extension-changelog')
  await api.ExtensionDetail.selectChangelog()

  // assert
  const changelog = api.Locator('.Changelog')
  await api.expect(changelog).toBeVisible()
}

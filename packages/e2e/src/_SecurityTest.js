// @ts-check

/**
 * @typedef {import('@lvce-editor/test-with-playwright').TestApi} TestApi
 */

/**
 * @param {Pick<TestApi, 'Extension' | 'ExtensionDetail'>} api
 * @param {string} extensionUri
 * @param {string} extensionId
 * @returns {Promise<void>}
 */
export const openSecurity = async (api, extensionUri, extensionId) => {
  // arrange
  await api.Extension.addWebExtension(extensionUri)

  // act
  await api.ExtensionDetail.open(extensionId)
  await api.ExtensionDetail.selectFeatures()
  await api.ExtensionDetail.openFeature('Security')
}

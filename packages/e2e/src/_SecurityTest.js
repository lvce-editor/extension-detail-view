// @ts-check

/**
 * @typedef {import('@lvce-editor/test-with-playwright').TestApi} TestApi
 */

/**
 * @param {Pick<TestApi, 'ExtensionDetail'>} api
 * @param {string} extensionId
 * @returns {Promise<void>}
 */
export const openSecurity = async (api, extensionId) => {
  // act
  await api.ExtensionDetail.open(extensionId)
  await api.ExtensionDetail.selectFeatures()
  await api.ExtensionDetail.openFeature('Security')
}

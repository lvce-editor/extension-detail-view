import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.feature-activated-runtime-uptime'

// Skipped until lvce-editor integrates an extension-management-worker release that reports uptime.
// The e2e harness runs the released app, so the Uptime row is absent before that integration.
export const skip = 1

export const test: Test = async ({ BaseUrl, expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  const assetDir = BaseUrl.getBaseUrl()
  const extensionUri = import.meta.resolve('../fixtures/extension-runtime-status')
  await Extension.addWebExtension(extensionUri)
  await Extension.activateByEvent('onCommand:runtimeStatus.activate', assetDir, 2)
  await ExtensionDetail.open('test.runtime-status')
  await ExtensionDetail.selectFeatures()

  // act
  await ExtensionDetail.openFeature('RuntimeStatus')

  // assert
  const definitionList = Locator('.FeatureContent dl')
  await expect(definitionList).toContainText('Status: Activated')
  await expect(definitionList).toContainText('Uptime: ')
}

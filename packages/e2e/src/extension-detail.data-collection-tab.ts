import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'extension-detail.data-collection-tab'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-data-collection'))

  // act
  await ExtensionDetail.open('test.data-collection')
  await ExtensionDetail.selectFeatures()
  await ExtensionDetail.openFeature('DataCollection')

  // assert
  const feature = Locator('.FeaturesList .Feature[name="DataCollection"]')
  await expect(feature).toHaveClass('FeatureSelected')
  const panel = Locator('.FeatureContent.DataCollection')
  await expect(panel).toHaveAttribute('role', 'panel')
  const heading = panel.locator(':scope > h1')
  await expect(heading).toHaveText('Data Collection')
  const message = panel.locator(':scope > p')
  await expect(message).toHaveText('The developer says this extension collects the following data:')
  const items = panel.locator(':scope > ul.DataCollectionList > li')
  await expect(items).toHaveCount(2)
  const firstItem = items.nth(0)
  await expect(firstItem).toHaveText('browsingActivity')
  const secondItem = items.nth(1)
  await expect(secondItem).toHaveText('personallyIdentifyingInfo')
}

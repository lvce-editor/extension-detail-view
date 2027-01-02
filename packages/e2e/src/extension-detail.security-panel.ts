import type { Test } from '@lvce-editor/test-with-playwright'
import { openSecurity } from './_SecurityTest.js'

export const name = 'extension-detail.security-panel'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-security-declarative'))

  // act
  await openSecurity({ ExtensionDetail }, 'test.security-declarative')

  // assert
  const panel = Locator('.FeatureContent.Security')
  await expect(panel).toHaveAttribute('role', 'panel')
  const targetLocator = panel.locator(':scope > h1')
  await expect(targetLocator).toHaveText('Security')
  const definitionList = panel.locator(':scope > dl.SecurityDefinitionList')
  await expect(definitionList).toHaveCount(1)
  const targetLocator2 = definitionList.locator(':scope > dt')
  await expect(targetLocator2).toHaveCount(4)
  const targetLocator3 = definitionList.locator(':scope > dd')
  await expect(targetLocator3).toHaveCount(4)
  const targetLocator4 = panel.locator(':scope > p')
  await expect(targetLocator4).toHaveCount(0)
  const targetLocator5 = panel.locator(':scope > table')
  await expect(targetLocator5).toHaveCount(0)
}

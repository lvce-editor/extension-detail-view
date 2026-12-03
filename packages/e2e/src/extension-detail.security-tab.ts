import type { Test } from '@lvce-editor/test-with-playwright'
import { openSecurity } from './_SecurityTest.js'

export const name = 'extension-detail.security-tab'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openSecurity({ Extension, ExtensionDetail }, import.meta.resolve('../fixtures/extension-basics'), 'test.extension-basics')

  // assert
  const topLevelTab = Locator('.ExtensionDetailTab[name="Security"]')
  await expect(topLevelTab).toHaveCount(0)
  const feature = Locator('.FeaturesList .Feature[name="Security"]')
  await expect(feature).toBeVisible()
  await expect(feature).toHaveClass('FeatureSelected')
}

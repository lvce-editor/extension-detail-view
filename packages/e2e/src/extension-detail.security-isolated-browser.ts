import type { Test } from '@lvce-editor/test-with-playwright'
import { openSecurity } from './_SecurityTest.js'

export const name = 'extension-detail.security-isolated-browser'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openSecurity({ Extension, ExtensionDetail }, import.meta.resolve('../fixtures/extension-security-isolated'), 'test.security-isolated')

  // assert
  const list = Locator('.SecurityDefinitionList')
  const networkRequests = list.locator('dt.NetworkRequests + dd')
  await expect(networkRequests).toHaveText('No')
  const codeExecution = list.locator('dt.CodeExecution + dd')
  await expect(codeExecution).toHaveText('Yes')
  const nodeJsCodeExecution = list.locator('dt.NodeJsCodeExecution + dd')
  await expect(nodeJsCodeExecution).toHaveText('No')
}

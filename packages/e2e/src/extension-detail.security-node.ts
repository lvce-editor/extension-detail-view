import type { Test } from '@lvce-editor/test-with-playwright'
import { openSecurity } from './_SecurityTest.js'

export const name = 'extension-detail.security-node'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // act
  await openSecurity({ Extension, ExtensionDetail }, import.meta.resolve('../fixtures/extension-security-node'), 'test.security-node')

  // assert
  const list = Locator('.SecurityDefinitionList')
  const networkRequests = list.locator('dt.NetworkRequests + dd')
  await expect(networkRequests).toHaveText('Yes')
  const codeExecution = list.locator('dt.CodeExecution + dd')
  await expect(codeExecution).toHaveText('No')
  const nodeJsCodeExecution = list.locator('dt.NodeJsCodeExecution + dd')
  await expect(nodeJsCodeExecution).toHaveText('Yes')
}

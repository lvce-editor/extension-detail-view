import type { Test } from '@lvce-editor/test-with-playwright'
import { openSecurity } from './_SecurityTest.js'

export const name = 'extension-detail.security-node'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-security-node'))

  // act
  await openSecurity({ ExtensionDetail }, 'test.security-node')

  // assert
  const list = Locator('.SecurityDefinitionList')
  const networkRequests = list.locator('dt.NetworkRequests + dd')
  await expect(networkRequests).toHaveText('Yes')
  const codeExecution = list.locator('dt.CodeExecution + dd')
  await expect(codeExecution).toHaveText('No')
  const nodeJsCodeExecution = list.locator('dt.NodeJsCodeExecution + dd')
  await expect(nodeJsCodeExecution).toHaveText('Yes')
}

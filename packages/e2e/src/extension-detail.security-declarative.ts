import type { Test } from '@lvce-editor/test-with-playwright'
import { openSecurity } from './_SecurityTest.js'

export const name = 'extension-detail.security-declarative'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-security-declarative'))

  // act
  await openSecurity({ ExtensionDetail }, 'test.security-declarative')

  // assert
  const list = Locator('.SecurityDefinitionList')
  const terminalExecution = list.locator('dt.TerminalExecution + dd')
  await expect(terminalExecution).toHaveText('No')
  const networkRequests = list.locator('dt.NetworkRequests + dd')
  await expect(networkRequests).toHaveText('No')
  const codeExecution = list.locator('dt.CodeExecution + dd')
  await expect(codeExecution).toHaveText('No')
  const nodeJsCodeExecution = list.locator('dt.NodeJsCodeExecution + dd')
  await expect(nodeJsCodeExecution).toHaveText('No')
}

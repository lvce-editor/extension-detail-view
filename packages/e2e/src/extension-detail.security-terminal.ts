import type { Test } from '@lvce-editor/test-with-playwright'
import { openSecurity } from './_SecurityTest.js'

export const name = 'extension-detail.security-terminal'

export const test: Test = async ({ expect, Extension, ExtensionDetail, Locator }) => {
  // arrange
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/extension-security-terminal'))

  // A manifest without executable entry points still discloses the requested capability.
  await openSecurity({ ExtensionDetail }, 'test.security-terminal')
  const list = Locator('.SecurityDefinitionList')
  const terminalExecution = list.locator('dt.TerminalExecution + dd')
  await expect(terminalExecution).toHaveText('Yes')
  const codeExecution = list.locator('dt.CodeExecution + dd')
  await expect(codeExecution).toHaveText('No')
}

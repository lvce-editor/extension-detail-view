import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.extension-detail-size-class-resize'

export const test: Test = async ({ Command, expect, ExtensionDetail, Locator }) => {
  await Command.execute('Layout.handleResize', 1200, 720)
  await ExtensionDetail.open('builtin.theme-atom-one-dark')
  const extensionDetail = Locator('.ExtensionDetail')
  await expect(extensionDetail).toHaveClass('Large')
  await expect(extensionDetail).toHaveCSS('row-gap', '20px')

  // the gap between header and tabs must match a view that was opened at this width
  await Command.execute('Layout.handleResize', 600, 720)
  await expect(extensionDetail).toHaveClass('Normal')
  await expect(extensionDetail).toHaveCSS('row-gap', 'normal')

  await Command.execute('Layout.handleResize', 1200, 720)
  await expect(extensionDetail).toHaveClass('Large')
  await expect(extensionDetail).toHaveCSS('row-gap', '20px')
}

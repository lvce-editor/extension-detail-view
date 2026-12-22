import { expect, test } from '@jest/globals'
import { PlatformType } from '@lvce-editor/constants'
import { DialogWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { handleReadmeLinkClick } from '../src/parts/HandleReadmeLinkClick/HandleReadmeLinkClick.ts'

test.each([PlatformType.Web, PlatformType.Electron])('opens links in the simple browser preview on platform %p', async (platform) => {
  using rpc = RendererWorker.registerMockRpc({
    'Layout.showPreview': () => {
      /**/
    },
    'SimpleBrowser.setUrl': () => {
      /**/
    },
  })
  await handleReadmeLinkClick(false, 'simpleBrowser', platform, 'https://example.com')
  expect(rpc.invocations).toStrictEqual([
    ['Layout.showPreview', 'simple-browser://'],
    ['SimpleBrowser.setUrl', 'https://example.com'],
  ])
})

test.each(['', 'external', 'invalid'])('defaults to the external browser for %p', async (setting) => {
  using rpc = RendererWorker.registerMockRpc({
    'Open.openExternal': () => {
      /**/
    },
  })
  await handleReadmeLinkClick(false, setting, PlatformType.Electron, 'https://example.com')
  expect(rpc.invocations).toStrictEqual([['Open.openExternal', 'https://example.com']])
})

test('canceling link protection does not open the simple browser', async () => {
  using rpc = RendererWorker.registerMockRpc({})
  using dialog = DialogWorker.registerMockRpc({ 'ConfirmPrompt.prompt': () => false })
  await handleReadmeLinkClick(true, 'simpleBrowser', PlatformType.Web, 'https://example.com')
  expect(dialog.invocations).toHaveLength(1)
  expect(rpc.invocations).toStrictEqual([])
})

test('finishes the click while the preview waits for the extension view to resize', async () => {
  const preview = Promise.withResolvers<void>()
  const navigation = Promise.withResolvers<void>()
  using rpc = RendererWorker.registerMockRpc({
    'Layout.showPreview': () => preview.promise,
    'SimpleBrowser.setUrl': () => navigation.resolve(),
  })

  await handleReadmeLinkClick(false, 'simpleBrowser', PlatformType.Electron, 'https://example.com')
  expect(rpc.invocations).toStrictEqual([['Layout.showPreview', 'simple-browser://']])

  preview.resolve()
  await navigation.promise
  expect(rpc.invocations.at(-1)).toStrictEqual(['SimpleBrowser.setUrl', 'https://example.com'])
})

import { expect, test } from '@jest/globals'
import { PlatformType } from '@lvce-editor/constants'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleResourceLinkClick } from '../src/parts/HandleResourceLinkClick/HandleResourceLinkClick.ts'

test.each(['', 'README.md'])('ignores an invalid resource link: %p', async (href) => {
  using mockRpc = RendererWorker.registerMockRpc({})
  const state = createDefaultState()

  const result = await handleResourceLinkClick(state, href)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([])
})

test.each(['http://example.com', 'https://example.com'])('opens an external resource link: %p', async (href) => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Open.openUrl': () => {
      /**/
    },
  })
  const state = {
    ...createDefaultState(),
    platform: PlatformType.Web,
  }

  const result = await handleResourceLinkClick(state, href)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['Open.openUrl', href]])
})

test('opens color theme file in editor', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Main.openUri': () => {
      /**/
    },
  })
  const state = {
    ...createDefaultState(),
    extensionUri: 'file:///extensions/test-theme',
  }

  const result = await handleResourceLinkClick(state, '#', 'themes/color-theme.json')

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['Main.openUri', '/extensions/test-theme/themes/color-theme.json']])
})

test('opens a file link in the editor', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Main.openUri': async () => undefined,
  })
  const state = createDefaultState()
  const uri = 'file:///extensions/my%20extension/schemas/package.schema.json'

  const result = await handleResourceLinkClick(state, uri)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['Main.openUri', uri]])
})

test('opens an external resource link in the simple browser from the loaded preference', async () => {
  const navigation = Promise.withResolvers<void>()
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.showPreview': () => {
      /**/
    },
    'SimpleBrowser.setUrl': () => navigation.resolve(),
  })
  const state = {
    ...createDefaultState(),
    linkBrowser: 'simpleBrowser',
    platform: PlatformType.Web,
  }

  const result = await handleResourceLinkClick(state, 'https://example.com')
  await navigation.promise

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.showPreview', 'simple-browser://'],
    ['SimpleBrowser.setUrl', 'https://example.com'],
  ])
})

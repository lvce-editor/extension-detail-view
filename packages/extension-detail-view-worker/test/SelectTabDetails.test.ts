import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as FileSystemWorker from '../src/parts/FileSystemWorker/FileSystemWorker.ts'
import * as InputName from '../src/parts/InputName/InputName.ts'
import * as MarkdownWorker from '../src/parts/MarkdownWorker/MarkdownWorker.ts'
import * as SelectTabDetails from '../src/parts/SelectTabDetails/SelectTabDetails.ts'

test('selectTabDetails sets selectedTab and detailsVirtualDom', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getLanguages': () => [{ extensions: ['.js'], id: 'javascript', tokenize: '/extensions/javascript/tokenize.js' }],
  })

  const markdownDom = [{ children: [], tag: 'h1', type: 'element' }]
  const expectedDom = [{ children: [], onContextMenu: DomEventListenerFunctions.HandleReadmeContextMenu, tag: 'h1', type: 'element' }]
  using mockRendererRpc = RendererWorker.registerMockRpc({
    'FileSystem.readFile': () => {
      return 'README CONTENT'
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.readFile': () => {
      return 'README CONTENT'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getVirtualDom': () => {
      return markdownDom
    },
    'Markdown.render': () => {
      return '<h1>README CONTENT</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    baseUrl: '/test/baseUrl',
    extension: {
      id: 'test-extension',
      name: 'Test Extension',
      path: '/test/path',
      version: '1.0.0',
    },
    extensionId: 'test-extension',
    platform: 0,
  }

  const result = await SelectTabDetails.selectTabDetails(state)

  expect(result).not.toHaveProperty('languages')
  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.getLanguages', state.platform, state.assetDir])
  expect(result.selectedTab).toBe(InputName.Details)
  expect(result.detailsVirtualDom).toStrictEqual(expectedDom)
  expect(mockRendererRpc.invocations).toStrictEqual([])
  expect(mockFileSystemRpc.invocations.length).toBeGreaterThan(0)
  expect(mockMarkdownRpc.invocations).toStrictEqual([
    [
      'Markdown.render',
      'README CONTENT',
      {
        baseUrl: '/test/baseUrl',
        extensionId: 'test-extension',
        languages: [{ extensions: ['.js'], id: 'javascript', tokenize: '/extensions/javascript/tokenize.js' }],
        linksExternal: true,
        locationProtocol: '',
      },
    ],
    ['Markdown.getVirtualDom', expect.any(String)],
  ])
})

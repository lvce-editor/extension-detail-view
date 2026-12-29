import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleClickSize from '../src/parts/HandleClickSize/HandleClickSize.ts'

test('handle click size - opens folder', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'OpenNativeFolder.openNativeFolder': () => {
      /**/
    },
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    extension: {
      id: 'test-id',
      uri: 'test://sample-folder',
    },
  }
  await HandleClickSize.handleClickSize(state)

  expect(mockRpc.invocations).toStrictEqual([['OpenNativeFolder.openNativeFolder', 'test://sample-folder']])
})

test('handle click size - falls back to the extension folder of the state when the manifest has no uri', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'OpenNativeFolder.openNativeFolder': () => {
      /**/
    },
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    extension: {
      id: 'test-id',
      uri: '',
    },
    extensionUri: 'file:///test/extension-folder',
  }
  await HandleClickSize.handleClickSize(state)

  expect(mockRpc.invocations).toStrictEqual([['OpenNativeFolder.openNativeFolder', 'file:///test/extension-folder']])
})

test('handle click size - shows an error dialog when the folder cannot be opened', async () => {
  const error = new Error('Folder does not exist')
  using rendererWorker = RendererWorker.registerMockRpc({
    'ErrorHandling.showErrorDialog'() {},
    'OpenNativeFolder.openNativeFolder'() {
      throw error
    },
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    extension: {
      id: 'test-id',
      uri: 'file:///test/missing-folder',
    },
  }
  const result = await HandleClickSize.handleClickSize(state)

  expect(result).toBe(state)
  expect(rendererWorker.invocations).toStrictEqual([
    ['OpenNativeFolder.openNativeFolder', 'file:///test/missing-folder'],
    ['ErrorHandling.showErrorDialog', error],
  ])
})

test('handle click size - shows an error dialog when the extension folder is unknown', async () => {
  using rendererWorker = RendererWorker.registerMockRpc({
    'ErrorHandling.showErrorDialog'() {},
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    extension: {
      id: 'test-id',
      uri: '',
    },
    extensionUri: '',
  }
  await HandleClickSize.handleClickSize(state)

  expect(rendererWorker.invocations).toStrictEqual([['ErrorHandling.showErrorDialog', new Error('The folder of this extension is unknown')]])
})

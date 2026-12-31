import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as OpenFolderInEditor from '../src/parts/OpenFolderInEditor/OpenFolderInEditor.ts'

test('openFolderInEditor - sets the workspace to the extension folder', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Workspace.setUri': () => {
      /**/
    },
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    extension: {
      id: 'test-id',
      uri: 'file:///test/extension-folder',
    },
  }
  const result = await OpenFolderInEditor.openFolderInEditor(state)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['Workspace.setUri', 'file:///test/extension-folder']])
})

test('openFolderInEditor - falls back to the extension folder of the state when the manifest has no uri', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Workspace.setUri': () => {
      /**/
    },
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    extension: {
      id: 'test-id',
      uri: '',
    },
    extensionUri: 'file:///test/fallback-folder',
  }
  await OpenFolderInEditor.openFolderInEditor(state)

  expect(mockRpc.invocations).toStrictEqual([['Workspace.setUri', 'file:///test/fallback-folder']])
})

test('openFolderInEditor - shows an error dialog and keeps the workspace when the folder is unknown', async () => {
  using rendererWorker = RendererWorker.registerMockRpc({
    'ErrorHandling.showErrorDialog'() {},
    'Workspace.setUri'() {},
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    extension: {
      id: 'test-id',
      uri: '',
    },
    extensionUri: '',
  }
  const result = await OpenFolderInEditor.openFolderInEditor(state)

  expect(result).toBe(state)
  expect(rendererWorker.invocations).toStrictEqual([['ErrorHandling.showErrorDialog', new Error('The folder of this extension is unknown')]])
})

test('openFolderInEditor - shows an error dialog when the workspace cannot be changed', async () => {
  const error = new Error('Folder does not exist')
  using rendererWorker = RendererWorker.registerMockRpc({
    'ErrorHandling.showErrorDialog'() {},
    'Workspace.setUri'() {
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
  await OpenFolderInEditor.openFolderInEditor(state)

  expect(rendererWorker.invocations).toStrictEqual([
    ['Workspace.setUri', 'file:///test/missing-folder'],
    ['ErrorHandling.showErrorDialog', error],
  ])
})

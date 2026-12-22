import { expect, test } from '@jest/globals'
import { ClipBoardWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import * as CopyImageUrl from '../src/parts/CopyImageUrl/CopyImageUrl.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'

test('copyImageUrl calls writeText with absolute URL and returns state unchanged', async () => {
  using mockRpc = ClipBoardWorker.registerMockRpc({
    'ClipBoard.writeText': () => {
      /**/
    },
  })

  const iconSrc = '/test/icon.png'
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    iconSrc,
    locationHost: 'example.com',
    locationProtocol: 'https:',
  }

  const result = await CopyImageUrl.copyImageUrl(state)

  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.writeText', 'https://example.com/test/icon.png']])
  expect(result).toBe(state)
})

test('copyImageUrl does not write when the icon source is empty', async () => {
  using mockRpc = ClipBoardWorker.registerMockRpc({})
  const state = createDefaultState()

  const result = await CopyImageUrl.copyImageUrl(state)

  expect(mockRpc.invocations).toStrictEqual([])
  expect(result).toBe(state)
})

import { expect, test } from '@jest/globals'
import { ClipBoardWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import * as CopyReadmeLink from '../src/parts/CopyReadmeLink/CopyReadmeLink.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'

test('copyReadmeLink calls writeText with href and returns state unchanged', async () => {
  using mockRpc = ClipBoardWorker.registerMockRpc({
    'ClipBoard.writeText': () => {
      /**/
    },
  })

  const href = 'https://example.com/readme'
  const state: ExtensionDetailState = createDefaultState()

  const result = await CopyReadmeLink.copyReadmeLink(state, href)

  expect(mockRpc.invocations).toStrictEqual([['ClipBoard.writeText', href]])
  expect(result).toBe(state)
})

import { test, expect } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as createDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleClickCategory from '../src/parts/HandleClickCategory/HandleClickCategory.ts'

test('handleClickCategory should call openExtensionSearch with category search', async () => {
  const state = createDefaultState.createDefaultState()
  const categoryId = 'programming-languages'

  using mockRpc = RendererWorker.registerMockRpc({
    'Extensions.handleInput': () => {
      /**/
    },
    'SideBar.openViewlet': () => {
      /**/
    },
  })

  const result = await HandleClickCategory.handleClickCategory(state, categoryId)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    ['SideBar.openViewlet', 'Extensions'],
    ['Extensions.handleInput', `@category:"${categoryId}"`, 2],
  ])
})

test('handleClickCategory should return state unchanged when categoryId is empty', async () => {
  const state = createDefaultState.createDefaultState()
  const categoryId = ''

  const result = await HandleClickCategory.handleClickCategory(state, categoryId)

  expect(result).toBe(state)
})

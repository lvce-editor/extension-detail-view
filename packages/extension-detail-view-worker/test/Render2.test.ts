import { beforeEach, expect, jest, test } from '@jest/globals'
import { WhenExpression } from '@lvce-editor/constants'
import { createMockRpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import * as createDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as ExtensionDetailStates from '../src/parts/ExtensionDetailStates/ExtensionDetailStates.ts'
import * as InputName from '../src/parts/InputName/InputName.ts'
import * as Render2 from '../src/parts/Render2/Render2.ts'

beforeEach(() => {
  ExtensionDetailStates.clear()
})

test('render2 should return render commands', async () => {
  const oldState = createDefaultState.createDefaultState()
  const newState = createDefaultState.createDefaultState()
  const uid = 1
  const diffResult = [DiffType.RenderItems]

  ExtensionDetailStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, diffResult)

  expect(Array.isArray(result)).toBe(true)
})

test('render2 queues renderer commands and returns a lightweight commit marker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 17)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 2
  const oldState = createDefaultState.createDefaultState()
  const newState = { ...oldState, detailsVirtualDom: [...oldState.detailsVirtualDom] }
  ExtensionDetailStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderItems])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.any(Array))
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 17]])
})

test('render2 leaves focus context management with the renderer worker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 23)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 3
  const oldState = createDefaultState.createDefaultState()
  const newState = {
    ...oldState,
    focus: WhenExpression.FocusExtensionDetailTabs,
    tabs: [{ enabled: true, label: 'Details', name: InputName.Details, selected: true }],
    uid,
  }
  ExtensionDetailStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderFocusContext])

  expect(queueCommands).toHaveBeenCalledWith(uid, [['Viewlet.focusElementByName', uid, InputName.Details]])
  expect(result).toStrictEqual([
    ['Viewlet.setFocusContext', uid, WhenExpression.FocusExtensionDetailTabs],
    ['Viewlet.commitPending', uid, 23],
  ])
})

test('render2 queues fallback focus commands with the view id', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 29)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 4
  const oldState = createDefaultState.createDefaultState()
  const newState = { ...oldState, focus: 0, uid }
  ExtensionDetailStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderFocus, DiffType.RenderFocusContext])

  expect(queueCommands).toHaveBeenCalledWith(uid, [
    ['Viewlet.focusElementByName', uid, ''],
    ['Viewlet.focusElementByName', uid, ''],
  ])
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 29]])
})

test('render2 renders state changes made after the caller computed its diff', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 31)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 5
  const oldState = createDefaultState.createDefaultState()
  ExtensionDetailStates.set(uid, oldState, { ...oldState, focus: 1, uid })

  await Render2.render2(uid, [])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.arrayContaining([['Viewlet.focusElementByName', uid, '']]))
})

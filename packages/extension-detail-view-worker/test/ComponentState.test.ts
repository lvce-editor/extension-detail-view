import { beforeEach, expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as ExtensionDetailStates from '../src/parts/ExtensionDetailStates/ExtensionDetailStates.ts'
import { getComponentDom } from '../src/parts/GetComponentDom/GetComponentDom.ts'
import { getComponentState } from '../src/parts/GetComponentState/GetComponentState.ts'
import { setComponentState } from '../src/parts/SetComponentState/SetComponentState.ts'

beforeEach(() => {
  ExtensionDetailStates.clear()
})

test('gets and sets the live component state', async () => {
  const uid = 101
  const oldState = { ...createDefaultState(), name: 'Before', uid }
  const newState = { ...oldState, name: 'After' }
  ExtensionDetailStates.set(uid, oldState, oldState)

  expect(getComponentState(uid)).toBe(oldState)
  await setComponentState(uid, newState)

  expect(ExtensionDetailStates.get(uid)).toStrictEqual({ newState, oldState, scheduledState: newState })
})

test('rejects an invalid live component state', async () => {
  const uid = 102
  const state = { ...createDefaultState(), uid }
  ExtensionDetailStates.set(uid, state, state)

  await expect(setComponentState(uid, { ...state, uid: 103 })).rejects.toThrow('Extension Detail state uid must remain 102')
  await expect(setComponentState(uid, [] as never)).rejects.toThrow('Extension Detail state must be an object')
})

test('inspects the current virtual DOM without advancing rendered state', () => {
  const uid = 104
  const oldState = { ...createDefaultState(), uid }
  const newState = { ...oldState, initial: false }
  ExtensionDetailStates.set(uid, oldState, newState)
  const before = ExtensionDetailStates.get(uid)
  const dom = getComponentDom(uid)

  expect(Array.isArray(dom)).toBe(true)
  expect(dom.length).toBeGreaterThan(0)
  expect(dom[0]).toStrictEqual(expect.objectContaining({ childCount: expect.any(Number), type: expect.any(Number) }))
  expect(ExtensionDetailStates.get(uid)).toStrictEqual(before)
  expect(ExtensionDetailStates.get(uid).oldState).toBe(oldState)
  expect(ExtensionDetailStates.get(uid).newState).toBe(newState)
})

import { expect, test } from '@jest/globals'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import type { Tab } from '../src/parts/Tab/Tab.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleTabFocus from '../src/parts/HandleTabFocus/HandleTabFocus.ts'

test.each([
  {
    expected: 1,
    focusedTabIndex: 0,
    name: 'updates focusedTabIndex to match tab with given name',
    tabNames: ['Details', 'Features', 'Changelog'],
    target: 'Features',
  },
  {
    expected: 0,
    focusedTabIndex: 1,
    name: 'updates focusedTabIndex to first tab when name matches first tab',
    tabNames: ['Details', 'Features'],
    target: 'Details',
  },
  { expected: 0, focusedTabIndex: 0, name: 'keeps focusedTabIndex when tab name not found', tabNames: ['Details'], target: 'NonExistent' },
  {
    expected: 2,
    focusedTabIndex: 0,
    name: 'updates focusedTabIndex to last tab',
    tabNames: ['Details', 'Features', 'Changelog'],
    target: 'Changelog',
  },
  { expected: 1, focusedTabIndex: 1, name: 'keeps focusedTabIndex when tabs array is empty', tabNames: [], target: 'AnyName' },
  {
    expected: 0,
    focusedTabIndex: 2,
    name: 'updates focusedTabIndex when already focused on different tab',
    tabNames: ['Details', 'Features', 'Changelog'],
    target: 'Details',
  },
  {
    expected: 5,
    focusedTabIndex: 5,
    name: 'keeps focusedTabIndex when focusedTabIndex is out of bounds and tab name not found',
    tabNames: ['Details'],
    target: 'NonExistent',
  },
] as const)('handleTabFocus $name', ({ expected, focusedTabIndex, tabNames, target }) => {
  const tabs = tabNames.map((name, index) => ({ enabled: true, label: name, name, selected: index === 0 }))
  const state = { ...createDefaultState(), focusedTabIndex, tabs }
  expect(HandleTabFocus.handleTabFocus(state, target).focusedTabIndex).toBe(expected)
})

test('handleTabFocus does not modify other state properties', () => {
  const tabs: readonly Tab[] = [
    {
      enabled: true,
      label: 'Details',
      name: 'Details',
      selected: true,
    },
    {
      enabled: true,
      label: 'Features',
      name: 'Features',
      selected: false,
    },
  ]
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    focusedTabIndex: 0,
    name: 'Test Extension',
    tabs,
  }
  const result = HandleTabFocus.handleTabFocus(state, 'Features')
  expect(result.name).toBe('Test Extension')
  expect(result.focusedTabIndex).toBe(1)
})

test('handleTabFocus returns new state object', () => {
  const tabs: readonly Tab[] = [
    {
      enabled: true,
      label: 'Details',
      name: 'Details',
      selected: true,
    },
    {
      enabled: true,
      label: 'Features',
      name: 'Features',
      selected: false,
    },
  ]
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    focusedTabIndex: 0,
    tabs,
  }
  const result = HandleTabFocus.handleTabFocus(state, 'Features')
  expect(result).not.toBe(state)
  expect(result.focusedTabIndex).toBe(1)
  expect(state.focusedTabIndex).toBe(0)
})

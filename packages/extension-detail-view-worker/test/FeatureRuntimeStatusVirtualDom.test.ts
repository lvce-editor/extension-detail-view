import { test, expect } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as ExtensionDetailStrings from '../src/parts/ExtensionDetailStrings/ExtensionDetailStrings.ts'
import { getRuntimeStatusVirtualDom } from '../src/parts/FeatureRuntimeStatusVirtualDom/FeatureRuntimeStatusVirtualDom.ts'
import * as RuntimeStatusType from '../src/parts/RuntimeStatusType/RuntimeStatusType.ts'

test('getRuntimeStatusVirtualDom should return correct virtual DOM structure with activated status and activation time', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 150.75,
    status: RuntimeStatusType.Activated,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(12) // div + h1 + h1 text + dl + dt + dt text + dd + dd text + dt + dt text + dd + dd text
  expect(result[0]).toStrictEqual({
    childCount: 2,
    className: ClassNames.FeatureContent,
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    childCount: 1,
    className: ClassNames.FeatureContentHeading,
    type: VirtualDomElements.H1,
  })
  expect(result[2]).toStrictEqual({
    childCount: 0,
    text: ExtensionDetailStrings.runtimeStatus(),
    type: VirtualDomElements.Text,
  })
  expect(result[3]).toStrictEqual({
    childCount: 4,
    className: 'RuntimeStatusDefinitionList',
    type: VirtualDomElements.Dl,
  })
  expect(result[4]).toStrictEqual({
    childCount: 1,
    className: 'RuntimeStatusDefinitionListKey',
    type: VirtualDomElements.Dt,
  })
  expect(result[5]).toStrictEqual({
    childCount: 0,
    text: 'Status: ',
    type: VirtualDomElements.Text,
  })
  expect(result[6]).toStrictEqual({
    childCount: 1,
    className: 'RuntimeStatusDefinitionListValue',
    type: VirtualDomElements.Dd,
  })
  expect(result[7]).toStrictEqual({
    childCount: 0,
    text: 'Activated',
    type: VirtualDomElements.Text,
  })
  expect(result[8]).toStrictEqual({
    childCount: 1,
    type: VirtualDomElements.Dt,
  })
  expect(result[9]).toStrictEqual({
    childCount: 0,
    text: 'Activation Time: ',
    type: VirtualDomElements.Text,
  })
  expect(result[10]).toStrictEqual({
    childCount: 1,
    type: VirtualDomElements.Dd,
  })
  expect(result[11]).toStrictEqual({
    childCount: 0,
    text: '150.75ms',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should render the activation event', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 20,
    status: RuntimeStatusType.Activated,
    wasActivatedByEvent: 'onCommand:runtimeStatus.activate',
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result[3]).toStrictEqual({
    childCount: 6,
    className: 'RuntimeStatusDefinitionList',
    type: VirtualDomElements.Dl,
  })
  expect(result).toContainEqual({
    childCount: 0,
    text: 'onCommand:runtimeStatus.activate',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should render extension worker memory usage', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    memoryUsage: 2 * 1024 ** 2,
    status: RuntimeStatusType.Activated,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result[3]).toStrictEqual({
    childCount: 4,
    className: 'RuntimeStatusDefinitionList',
    type: VirtualDomElements.Dl,
  })
  expect(result).toContainEqual({
    childCount: 0,
    text: 'Memory Usage: ',
    type: VirtualDomElements.Text,
  })
  expect(result).toContainEqual({
    childCount: 0,
    text: '2 MB',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should return correct virtual DOM structure with error status and no activation time', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 0,
    status: RuntimeStatusType.Error,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(8) // div + h1 + h1 text + dl + dt + dt text + dd + dd text
  expect(result[0]).toStrictEqual({
    childCount: 2, // heading + dl
    className: ClassNames.FeatureContent,
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    childCount: 1,
    className: 'FeatureContentHeading',
    type: VirtualDomElements.H1,
  })
  expect(result[2]).toStrictEqual({
    childCount: 0,
    text: ExtensionDetailStrings.runtimeStatus(),
    type: VirtualDomElements.Text,
  })
  expect(result[3]).toStrictEqual({
    childCount: 2,
    className: 'RuntimeStatusDefinitionList',
    type: VirtualDomElements.Dl,
  })
  expect(result[4]).toStrictEqual({
    childCount: 1,
    className: 'RuntimeStatusDefinitionListKey',
    type: VirtualDomElements.Dt,
  })
  expect(result[5]).toStrictEqual({
    childCount: 0,
    text: 'Status: ',
    type: VirtualDomElements.Text,
  })
  expect(result[6]).toStrictEqual({
    childCount: 1,
    className: 'RuntimeStatusDefinitionListValue',
    type: VirtualDomElements.Dd,
  })
  expect(result[7]).toStrictEqual({
    childCount: 0,
    text: 'error',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should handle different status types', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 0,
    status: RuntimeStatusType.Activating,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(8)
  expect(result[7]).toStrictEqual({
    childCount: 0,
    text: 'Activating',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should handle importing status', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 0,
    status: RuntimeStatusType.Importing,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(8)
  expect(result[7]).toStrictEqual({
    childCount: 0,
    text: 'importing',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should handle none status', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 0,
    status: RuntimeStatusType.None,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(8)
  expect(result[7]).toStrictEqual({
    childCount: 0,
    text: 'Not Running',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should show disabled when the extension is disabled', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    disabled: true,
    status: RuntimeStatusType.None,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(8)
  expect(result[7]).toStrictEqual({
    childCount: 0,
    text: 'Disabled',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should format activation time correctly', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 123.456,
    status: RuntimeStatusType.Activated,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(12)
  expect(result[11]).toStrictEqual({
    childCount: 0,
    text: '123.46ms',
    type: VirtualDomElements.Text,
  })
})

test('getRuntimeStatusVirtualDom should handle zero activation time', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 0,
    status: RuntimeStatusType.Activated,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).toHaveLength(8) // No activation time entries
  expect(result[0].childCount).toBe(2) // Only heading and dl
})

test('getRuntimeStatusVirtualDom should render uptime of an activated extension', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    activationTime: 20,
    memoryUsage: 2 * 1024 ** 2,
    status: RuntimeStatusType.Activated,
    uptime: 192_000,
    wasActivatedByEvent: 'onCommand:runtimeStatus.activate',
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result[3]).toStrictEqual({
    childCount: 10,
    className: 'RuntimeStatusDefinitionList',
    type: VirtualDomElements.Dl,
  })
  expect(result.slice(-4)).toStrictEqual([
    { childCount: 1, type: VirtualDomElements.Dt },
    { childCount: 0, text: 'Uptime: ', type: VirtualDomElements.Text },
    { childCount: 1, type: VirtualDomElements.Dd },
    { childCount: 0, text: '3m 12s', type: VirtualDomElements.Text },
  ])
})

test('getRuntimeStatusVirtualDom should not render uptime when it is unavailable', () => {
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    status: RuntimeStatusType.Activating,
    uptime: 0,
  }

  const result = getRuntimeStatusVirtualDom(state)

  expect(result).not.toContainEqual({ childCount: 0, text: 'Uptime: ', type: VirtualDomElements.Text })
  expect(result[3]).toStrictEqual({
    childCount: 2,
    className: 'RuntimeStatusDefinitionList',
    type: VirtualDomElements.Dl,
  })
})

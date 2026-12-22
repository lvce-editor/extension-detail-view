import { test, expect } from '@jest/globals'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as InputName from '../src/parts/InputName/InputName.ts'
import { renderScrollTop } from '../src/parts/RenderScrollTop/RenderScrollTop.ts'

test('should return readme scroll top when selected tab is Details', () => {
  const oldState: ExtensionDetailState = createDefaultState()
  const newState: ExtensionDetailState = {
    ...createDefaultState(),
    changelogScrollTop: 200,
    readmeScrollTop: 100,
    selectedTab: InputName.Details,
    uid: 123,
  }

  const result = renderScrollTop(oldState, newState)

  expect(result).toStrictEqual(['Viewlet.setProperty', 123, '.ExtensionDetailPanel .Markdown', 'scrollTop', 100])
})

test('should return changelog scroll top when selected tab is Changelog', () => {
  const oldState: ExtensionDetailState = createDefaultState()
  const newState: ExtensionDetailState = {
    ...createDefaultState(),
    changelogScrollTop: 200,
    readmeScrollTop: 100,
    selectedTab: InputName.Changelog,
    uid: 456,
  }

  const result = renderScrollTop(oldState, newState)

  expect(result).toStrictEqual(['Viewlet.setProperty', 456, '.ExtensionDetailPanel .Markdown', 'scrollTop', 200])
})

test('should return empty array when selected tab is not Details or Changelog', () => {
  const oldState: ExtensionDetailState = createDefaultState()
  const newState: ExtensionDetailState = {
    ...createDefaultState(),
    changelogScrollTop: 200,
    readmeScrollTop: 100,
    selectedTab: InputName.Features,
    uid: 789,
  }

  const result = renderScrollTop(oldState, newState)

  expect(result).toStrictEqual([])
})

test('should return empty array when selected tab is empty string', () => {
  const oldState: ExtensionDetailState = createDefaultState()
  const newState: ExtensionDetailState = {
    ...createDefaultState(),
    changelogScrollTop: 200,
    readmeScrollTop: 100,
    selectedTab: '',
    uid: 999,
  }

  const result = renderScrollTop(oldState, newState)

  expect(result).toStrictEqual([])
})

test('should handle zero scroll top values', () => {
  const oldState: ExtensionDetailState = createDefaultState()
  const newState: ExtensionDetailState = {
    ...createDefaultState(),
    changelogScrollTop: 0,
    readmeScrollTop: 0,
    selectedTab: InputName.Details,
    uid: 111,
  }

  const result = renderScrollTop(oldState, newState)

  expect(result).toStrictEqual(['Viewlet.setProperty', 111, '.ExtensionDetailPanel .Markdown', 'scrollTop', 0])
})

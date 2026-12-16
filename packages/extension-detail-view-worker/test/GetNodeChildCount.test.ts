import { expect, test } from '@jest/globals'
import * as GetNodeChildCount from '../src/parts/GetNodeChildCount/GetNodeChildCount.ts'

test('returns the child count of a node', () => {
  expect(GetNodeChildCount.getNodeChildCount({ childCount: 3 })).toBe(3)
})

test('treats a node without child count as a leaf', () => {
  expect(GetNodeChildCount.getNodeChildCount({})).toBe(0)
})

import { test, expect } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import { getActivationTimeVirtualDom } from '../src/parts/GetActivationTimeVirtualDom/GetActivationTimeVirtualDom.ts'

test('getActivationTimeVirtualDom should return empty array when activation time is zero', () => {
  const result = getActivationTimeVirtualDom(0)

  expect(result).toHaveLength(0)
})

test('getActivationTimeVirtualDom should return correct virtual DOM structure when activation time is provided', () => {
  const result = getActivationTimeVirtualDom(200.5)

  const expectedDom = [
    {
      childCount: 1,
      type: VirtualDomElements.Dt,
    },
    {
      childCount: 0,
      text: 'Activation Time: ',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      type: VirtualDomElements.Dd,
    },
    {
      childCount: 0,
      text: '200.50ms',
      type: VirtualDomElements.Text,
    },
  ]

  expect(result).toStrictEqual(expectedDom)
})

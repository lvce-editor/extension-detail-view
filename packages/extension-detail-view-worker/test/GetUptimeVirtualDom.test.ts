import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import { getUptimeVirtualDom } from '../src/parts/GetUptimeVirtualDom/GetUptimeVirtualDom.ts'

test.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])('returns no row when uptime is unavailable: %s', (uptime) => {
  expect(getUptimeVirtualDom(uptime)).toStrictEqual([])
})

test('returns formatted uptime row', () => {
  expect(getUptimeVirtualDom(192_000)).toStrictEqual([
    {
      childCount: 1,
      type: VirtualDomElements.Dt,
    },
    {
      childCount: 0,
      text: 'Uptime: ',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      type: VirtualDomElements.Dd,
    },
    {
      childCount: 0,
      text: '3m 12s',
      type: VirtualDomElements.Text,
    },
  ])
})

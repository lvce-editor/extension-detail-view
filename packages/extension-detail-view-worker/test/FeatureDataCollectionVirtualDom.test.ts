import { expect, test } from '@jest/globals'
import { getDataCollectionVirtualDom } from '../src/parts/FeatureDataCollectionVirtualDom/FeatureDataCollectionVirtualDom.ts'
import * as GetDataCollectionVirtualDom from '../src/parts/GetDataCollectionVirtualDom/GetDataCollectionVirtualDom.ts'

test('returns data collection virtual dom for the extension', () => {
  const state = { extension: { dataCollection: { collects: true, types: ['browsingActivity'] } } }

  expect(getDataCollectionVirtualDom(state)).toStrictEqual(GetDataCollectionVirtualDom.getDataCollectionVirtualDom(state.extension))
})

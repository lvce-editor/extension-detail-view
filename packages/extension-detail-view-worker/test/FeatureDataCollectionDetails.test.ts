import { expect, test } from '@jest/globals'
import { getDataCollectionDetails } from '../src/parts/FeatureDataCollectionDetails/FeatureDataCollectionDetails.ts'

test('returns the extension', async () => {
  const extension = { dataCollection: { collects: false } }

  expect(await getDataCollectionDetails(extension)).toStrictEqual({ extension })
})

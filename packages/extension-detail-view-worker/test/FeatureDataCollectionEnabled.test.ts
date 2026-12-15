import { expect, test } from '@jest/globals'
import { featureDataCollectionEnabled } from '../src/parts/FeatureDataCollectionEnabled/FeatureDataCollectionEnabled.ts'

test('data collection is always enabled', () => {
  expect(featureDataCollectionEnabled()).toBe(true)
})

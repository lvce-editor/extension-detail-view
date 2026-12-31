import { expect, test } from '@jest/globals'
import * as FeatureDataCollectionEnabled from '../src/parts/FeatureDataCollectionEnabled/FeatureDataCollectionEnabled.ts'

test('featureDataCollectionEnabled returns false when extension has no dataCollection property', () => {
  const extension: unknown = { name: 'test-extension' }
  expect(FeatureDataCollectionEnabled.featureDataCollectionEnabled(extension)).toBe(false)
})

test('featureDataCollectionEnabled returns false when dataCollection is undefined', () => {
  const extension: unknown = { dataCollection: undefined }
  expect(FeatureDataCollectionEnabled.featureDataCollectionEnabled(extension)).toBe(false)
})

test('featureDataCollectionEnabled returns false when extension is null', () => {
  const extension: unknown = null
  expect(FeatureDataCollectionEnabled.featureDataCollectionEnabled(extension)).toBe(false)
})

test('featureDataCollectionEnabled returns false when extension is undefined', () => {
  const extension: unknown = undefined
  expect(FeatureDataCollectionEnabled.featureDataCollectionEnabled(extension)).toBe(false)
})

test('featureDataCollectionEnabled returns true when dataCollection declares collects false', () => {
  const extension: unknown = { dataCollection: { collects: false } }
  expect(FeatureDataCollectionEnabled.featureDataCollectionEnabled(extension)).toBe(true)
})

test('featureDataCollectionEnabled returns true when dataCollection declares collects true with types', () => {
  const extension: unknown = { dataCollection: { collects: true, types: ['browsingActivity'] } }
  expect(FeatureDataCollectionEnabled.featureDataCollectionEnabled(extension)).toBe(true)
})

test('featureDataCollectionEnabled keeps the entry for a present but malformed dataCollection value', () => {
  const extension: unknown = { dataCollection: null }
  expect(FeatureDataCollectionEnabled.featureDataCollectionEnabled(extension)).toBe(true)
})

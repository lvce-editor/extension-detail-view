import { expect, test } from '@jest/globals'
import { getDataCollectionInfo } from '../src/parts/GetDataCollectionInfo/GetDataCollectionInfo.ts'

test('reports that the developer has not declared data collection when the field is missing', () => {
  expect(getDataCollectionInfo({})).toEqual({
    message: 'The developer has not said whether this extension collects data.',
    types: [],
  })
})

test('reports that the developer has not declared data collection when collects is not a boolean', () => {
  expect(getDataCollectionInfo({ dataCollection: { collects: 'yes', types: ['browsingActivity'] } }).message).toBe(
    'The developer has not said whether this extension collects data.',
  )
  expect(getDataCollectionInfo({ dataCollection: 'none' }).message).toBe('The developer has not said whether this extension collects data.')
})

test('reports that the extension does not require data collection', () => {
  expect(getDataCollectionInfo({ dataCollection: { collects: false, types: ['browsingActivity'] } })).toEqual({
    message: "The developer says this extension doesn't require data collection.",
    types: [],
  })
})

test('lists the declared data types when the extension collects data', () => {
  expect(getDataCollectionInfo({ dataCollection: { collects: true, types: ['browsingActivity', 'personallyIdentifyingInfo'] } })).toEqual({
    message: 'The developer says this extension collects the following data:',
    types: ['browsingActivity', 'personallyIdentifyingInfo'],
  })
})

test('ignores invalid data type entries', () => {
  expect(getDataCollectionInfo({ dataCollection: { collects: true, types: ['browsingActivity', '', 42, null] } }).types).toEqual(['browsingActivity'])
})

test('reports unspecified data types when the extension collects data without listing any', () => {
  expect(getDataCollectionInfo({ dataCollection: { collects: true } })).toEqual({
    message: "The developer says this extension collects data but doesn't specify what kind.",
    types: [],
  })
  expect(getDataCollectionInfo({ dataCollection: { collects: true, types: [] } }).message).toBe(
    "The developer says this extension collects data but doesn't specify what kind.",
  )
})

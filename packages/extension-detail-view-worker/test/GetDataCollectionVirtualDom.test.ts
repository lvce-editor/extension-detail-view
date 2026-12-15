import { expect, test } from '@jest/globals'
import { AriaRoles, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import { getDataCollectionVirtualDom } from '../src/parts/GetDataCollectionVirtualDom/GetDataCollectionVirtualDom.ts'

test('renders a panel with heading and message when no data types are declared', () => {
  const result = getDataCollectionVirtualDom({ dataCollection: { collects: false } })

  expect(result[0]).toMatchObject({ childCount: 2, className: expect.stringContaining(ClassNames.DataCollection), role: AriaRoles.Panel })
  expect(result[1]).toMatchObject({ className: ClassNames.FeatureContentHeading, type: VirtualDomElements.H1 })
  expect(result[2]).toMatchObject({ text: 'Data Collection', type: VirtualDomElements.Text })
  expect(result).toContainEqual(expect.objectContaining({ type: VirtualDomElements.P }))
  expect(result).toContainEqual(expect.objectContaining({ text: "The developer says this extension doesn't require data collection." }))
  expect(result).not.toContainEqual(expect.objectContaining({ type: VirtualDomElements.Ul }))
})

test('renders a list item for each declared data type', () => {
  const result = getDataCollectionVirtualDom({ dataCollection: { collects: true, types: ['browsingActivity', 'personallyIdentifyingInfo'] } })

  expect(result[0]).toMatchObject({ childCount: 3 })
  expect(result).toContainEqual({ childCount: 2, className: ClassNames.DataCollectionList, type: VirtualDomElements.Ul })
  expect(result.filter((node) => node.type === VirtualDomElements.Li)).toHaveLength(2)
  expect(result).toContainEqual(expect.objectContaining({ text: 'browsingActivity' }))
  expect(result).toContainEqual(expect.objectContaining({ text: 'personallyIdentifyingInfo' }))
})

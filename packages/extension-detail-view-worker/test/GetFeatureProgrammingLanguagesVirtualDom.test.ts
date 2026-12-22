import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { Row } from '../src/parts/Row/Row.ts'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as GetFeatureProgrammingLanguagesVirtualDom from '../src/parts/GetFeatureProgrammingLanguagesVirtualDom/GetFeatureProgrammingLanguagesVirtualDom.ts'
import * as TableCellType from '../src/parts/TableCellType/TableCellType.ts'
import { text } from '../src/parts/VirtualDomHelpers/VirtualDomHelpers.ts'

test('feature programming languages virtual dom', () => {
  const programmingLanguages: readonly Row[] = [
    [
      {
        type: TableCellType.Text,
        value: 'test',
      },
      {
        type: TableCellType.Text,

        value: 'test',
      },
      {
        type: TableCellType.Text,

        value: 'test',
      },
      {
        type: TableCellType.Text,

        value: 'test',
      },
      {
        type: TableCellType.Text,

        value: 'test',
      },
    ],
  ]
  expect(GetFeatureProgrammingLanguagesVirtualDom.getFeatureProgrammingLanguagesVirtualDom(programmingLanguages)).toStrictEqual([
    {
      childCount: 2,
      className: ClassNames.FeatureContent,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'FeatureContentHeading',
      type: VirtualDomElements.H1,
    },
    text('Programming Languages'),
    {
      childCount: 2,
      className: 'Table',
      type: VirtualDomElements.Table,
    },
    {
      childCount: 1,
      type: VirtualDomElements.THead,
    },
    {
      childCount: 5,
      type: VirtualDomElements.Tr,
    },
    {
      childCount: 1,
      className: 'TableHeading TableCell',
      type: VirtualDomElements.Th,
    },
    {
      childCount: 0,
      text: 'ID',
      type: VirtualDomElements.Text,
    },

    {
      childCount: 1,
      className: 'TableHeading TableCell',
      type: VirtualDomElements.Th,
    },
    {
      childCount: 0,
      text: 'Name',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      className: 'TableHeading TableCell',
      type: VirtualDomElements.Th,
    },
    {
      childCount: 0,
      text: 'File Extensions',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      className: 'TableHeading TableCell',
      type: VirtualDomElements.Th,
    },
    {
      childCount: 0,
      text: 'Grammar',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      className: 'TableHeading TableCell',
      type: VirtualDomElements.Th,
    },
    {
      childCount: 0,
      text: 'Snippets',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      type: VirtualDomElements.TBody,
    },
    {
      childCount: 5,
      type: VirtualDomElements.Tr,
    },
    {
      childCount: 1,
      className: 'TableCell',
      type: VirtualDomElements.Td,
    },
    {
      childCount: 0,
      text: 'test',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      className: 'TableCell',
      type: VirtualDomElements.Td,
    },
    {
      childCount: 0,
      text: 'test',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      className: 'TableCell',
      type: VirtualDomElements.Td,
    },
    {
      childCount: 0,
      text: 'test',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      className: 'TableCell',
      type: VirtualDomElements.Td,
    },
    {
      childCount: 0,
      text: 'test',
      type: VirtualDomElements.Text,
    },
    {
      childCount: 1,
      className: 'TableCell',
      type: VirtualDomElements.Td,
    },
    {
      childCount: 0,
      text: 'test',
      type: VirtualDomElements.Text,
    },
  ])
})

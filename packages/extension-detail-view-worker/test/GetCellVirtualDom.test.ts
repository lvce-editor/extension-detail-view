import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as GetCellVirtualDom from '../src/parts/GetCellVirtualDom/GetCellVirtualDom.ts'
import * as TableCellType from '../src/parts/TableCellType/TableCellType.ts'
import { text } from '../src/parts/VirtualDomHelpers/VirtualDomHelpers.ts'

const emptyCellDom = [
  {
    childCount: 1,
    className: ClassNames.TableCell,
    type: VirtualDomElements.Td,
  },
  text('-'),
]

test('renders a placeholder for an empty text cell', () => {
  expect(GetCellVirtualDom.getCellVirtualDom({ type: TableCellType.Text, value: '' })).toStrictEqual(emptyCellDom)
})

test('renders a placeholder for an undefined text cell', () => {
  expect(GetCellVirtualDom.getCellVirtualDom({ type: TableCellType.Text, value: undefined as any })).toStrictEqual(emptyCellDom)
})

test('renders a placeholder for an empty code list cell', () => {
  expect(GetCellVirtualDom.getCellVirtualDom({ listItems: [], type: TableCellType.CodeList, value: '' })).toStrictEqual(emptyCellDom)
})

test('renders check mark cells normally', () => {
  expect(GetCellVirtualDom.getCellVirtualDom({ checked: false, type: TableCellType.CheckMark, value: '' })).toStrictEqual([
    {
      childCount: 1,
      className: ClassNames.TableCell,
      type: VirtualDomElements.Td,
    },
    text('no'),
  ])
})

test('renders a populated text cell normally', () => {
  expect(GetCellVirtualDom.getCellVirtualDom({ type: TableCellType.Text, value: 'value' })).toStrictEqual([
    {
      childCount: 1,
      className: ClassNames.TableCell,
      type: VirtualDomElements.Td,
    },
    text('value'),
  ])
})

test('renders an explicitly empty default value without a placeholder', () => {
  expect(GetCellVirtualDom.getCellVirtualDom({ preserveEmptyValue: true, type: TableCellType.Text, value: '' })).toStrictEqual([
    {
      childCount: 1,
      className: ClassNames.TableCell,
      type: VirtualDomElements.Td,
    },
    text(''),
  ])
})

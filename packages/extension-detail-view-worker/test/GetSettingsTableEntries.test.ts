import { expect, test } from '@jest/globals'
import { getFeatureDetailsSettings } from '../src/parts/GetFeatureDetailsSettings/GetFeatureDetailsSettings.ts'
import * as GetSettingsTableEntries from '../src/parts/GetSettingsTableEntries/GetSettingsTableEntries.ts'
import * as TableCellType from '../src/parts/TableCellType/TableCellType.ts'

test('get settings table entries with settings', () => {
  const extension = {
    settings: [
      {
        default: 14,
        description: 'Controls the font size in pixels',
        id: 'editor.fontSize',
        type: 'number',
      },
      {
        default: 'monospace',
        description: 'Controls the font family',
        id: 'editor.fontFamily',
        type: 'string',
      },
    ],
  }
  const { settings = [] } = getFeatureDetailsSettings(extension)
  expect(GetSettingsTableEntries.getSettingsTableEntries(settings)).toStrictEqual({
    headings: ['ID', 'Description', 'Default'],
    rows: [
      [
        { type: TableCellType.Text, value: 'editor.fontSize' },
        { type: TableCellType.Text, value: 'Controls the font size in pixels' },
        { type: TableCellType.Text, value: '14' },
      ],
      [
        { type: TableCellType.Text, value: 'editor.fontFamily' },
        { type: TableCellType.Text, value: 'Controls the font family' },
        { type: TableCellType.Text, value: 'monospace' },
      ],
    ],
  })
})

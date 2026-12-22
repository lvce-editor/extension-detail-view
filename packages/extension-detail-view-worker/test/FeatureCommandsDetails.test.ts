import { test, expect } from '@jest/globals'
import * as FeatureCommandsDetails from '../src/parts/FeatureCommandsDetails/FeatureCommandsDetails.ts'

test('getCommandsDetails should return command details', async () => {
  const extension = {
    commands: [
      { id: 'extension.command1', label: 'Command 1' },
      { id: 'extension.command2', label: 'Command 2' },
    ],
  }

  const result = await FeatureCommandsDetails.getCommandsDetails(extension)

  expect(result).toHaveProperty('commands')
  expect(Array.isArray(result.commands)).toBe(true)
  expect(result.commands).toHaveLength(2)
})

test('getCommandsDetails should handle empty commands', async () => {
  const extension = {}

  const result = await FeatureCommandsDetails.getCommandsDetails(extension)

  expect(result).toStrictEqual({
    commands: [],
  })
})

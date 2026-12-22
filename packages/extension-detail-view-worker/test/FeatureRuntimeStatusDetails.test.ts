import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import type { RuntimeStatus } from '../src/parts/RuntimeStatus/RuntimeStatus.ts'
import { getRuntimeStatusDetails } from '../src/parts/FeatureRuntimeStatusDetails/FeatureRuntimeStatusDetails.ts'
import * as RuntimeStatusType from '../src/parts/RuntimeStatusType/RuntimeStatusType.ts'

test('getRuntimeStatusDetails should return runtime status details for extension', async () => {
  const mockRuntimeStatus: RuntimeStatus = {
    activationEvent: 'onStartupFinished',
    activationTime: 150.75,
    id: 'test-extension',
    importTime: 0,
    memoryUsage: 4096,
    status: RuntimeStatusType.Activated,
  }

  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getRuntimeStatus': () => {
      return mockRuntimeStatus
    },
  })

  const extension = {
    id: 'test-extension',
    name: 'Test Extension',
  }

  const result = await getRuntimeStatusDetails(extension)

  expect(result).toStrictEqual({
    activationTime: 150.75,
    importTime: 0,
    memoryUsage: 4096,
    status: RuntimeStatusType.Activated,
    wasActivatedByEvent: 'onStartupFinished',
  })
  expect(mockRpc.invocations).toStrictEqual([['Extensions.getRuntimeStatus', 'test-extension']])
})

test('getRuntimeStatusDetails should handle different activation events', async () => {
  const mockRuntimeStatus: RuntimeStatus = {
    activationEvent: 'onCommand:test.command',
    activationTime: 200,
    id: 'another-extension',
    importTime: 0,
    status: RuntimeStatusType.Activating,
  }

  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getRuntimeStatus': () => {
      return mockRuntimeStatus
    },
  })

  const extension = {
    id: 'another-extension',
    name: 'Another Extension',
  }

  const result = await getRuntimeStatusDetails(extension)

  expect(result).toStrictEqual({
    activationTime: 200,
    importTime: 0,
    memoryUsage: 0,
    status: RuntimeStatusType.Activating,
    wasActivatedByEvent: 'onCommand:test.command',
  })
  expect(mockRpc.invocations).toStrictEqual([['Extensions.getRuntimeStatus', 'another-extension']])
})

test('getRuntimeStatusDetails should handle error status', async () => {
  const mockRuntimeStatus: RuntimeStatus = {
    activationEvent: '',
    activationTime: 0,
    id: 'error-extension',
    importTime: 0,
    status: RuntimeStatusType.Error,
  }

  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getRuntimeStatus': () => {
      return mockRuntimeStatus
    },
  })

  const extension = {
    id: 'error-extension',
    name: 'Error Extension',
  }

  const result = await getRuntimeStatusDetails(extension)

  expect(result).toStrictEqual({
    activationTime: 0,
    importTime: 0,
    memoryUsage: 0,
    status: RuntimeStatusType.Error,
    wasActivatedByEvent: '',
  })
  expect(mockRpc.invocations).toStrictEqual([['Extensions.getRuntimeStatus', 'error-extension']])
})

test('getRuntimeStatusDetails should propagate errors from getRuntimeStatus', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getRuntimeStatus': () => {
      throw new Error('Runtime status error')
    },
  })

  const extension = {
    id: 'failing-extension',
    name: 'Failing Extension',
  }

  await expect(getRuntimeStatusDetails(extension)).rejects.toThrow('Runtime status error')
  expect(mockRpc.invocations).toStrictEqual([['Extensions.getRuntimeStatus', 'failing-extension']])
})

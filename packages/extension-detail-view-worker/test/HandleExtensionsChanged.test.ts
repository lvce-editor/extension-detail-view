import { beforeAll, expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FileSystemWorker from '../src/parts/FileSystemWorker/FileSystemWorker.ts'
import { handleExtensionsChanged } from '../src/parts/HandleExtensionsChanged/HandleExtensionsChanged.ts'
import * as InputName from '../src/parts/InputName/InputName.ts'
import * as MarkdownWorker from '../src/parts/MarkdownWorker/MarkdownWorker.ts'

beforeAll(() => {
  // @ts-ignore
  globalThis.location = {
    host: 'lvce-editor.github.io',
    origin: 'https://lvce-editor.github.io',
    protocol: 'https:',
  }
})

const registerMocks = (disabled: boolean): Disposable[] => {
  const extension: any = {
    builtin: false,
    description: 'A test extension',
    disabled,
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    uri: '/test/uri',
    version: '1.0.0',
  }
  return [
    ExtensionManagementWorker.registerMockRpc({
      'Extensions.getLanguages': () => [],
    }),
    RendererWorker.registerMockRpc({
      'ExtensionManagement.getExtension': () => extension,
      'Layout.getApplicationName': () => 'test-app',
      'Layout.getCommit': () => 'test-commit',
      'Preferences.getMany': (keys: readonly string[]) => keys.map(() => false),
    }),
    FileSystemWorker.registerMockRpc({
      'FileSystem.exists': () => true,
      'FileSystem.getFolderSize': () => 1024,
      'FileSystem.readDirWithFileTypes': () => [],
      'FileSystem.readFile': () => '# Test Content',
    }),
    MarkdownWorker.registerMockRpc({
      'Markdown.getMarkdownDom': () => [{ childCount: 1, type: 1 }],
      'Markdown.getVirtualDom': () => [{ childCount: 1, type: 1 }],
      'Markdown.render': () => '<h1>Test Content</h1>',
    }),
  ]
}

const createState = (selectedTab: string): ExtensionDetailState => {
  return {
    ...createDefaultState(),
    assetDir: '/test/assets',
    changelogScrollTop: 12,
    disabled: false,
    initial: false,
    readmeScrollTop: 34,
    selectedTab,
    uri: 'extension-detail://test-extension',
    width: 800,
  }
}

test('handleExtensionsChanged - keeps the selected changelog tab when the extension is disabled', async () => {
  const mocks = registerMocks(true)
  try {
    const state = createState(InputName.Changelog)
    const newState = await handleExtensionsChanged(state)
    expect(newState.disabled).toBe(true)
    expect(newState.selectedTab).toBe(InputName.Changelog)
    expect(newState.tabs.find((tab) => tab.selected)?.name).toBe(InputName.Changelog)
    expect(newState.changelogScrollTop).toBe(12)
    expect(newState.readmeScrollTop).toBe(34)
  } finally {
    for (const mock of mocks) {
      mock[Symbol.dispose]()
    }
  }
})

test('handleExtensionsChanged - falls back to details when no tab is selected yet', async () => {
  const mocks = registerMocks(false)
  try {
    const state = createState('')
    const newState = await handleExtensionsChanged(state)
    expect(newState.selectedTab).toBe(InputName.Details)
  } finally {
    for (const mock of mocks) {
      mock[Symbol.dispose]()
    }
  }
})

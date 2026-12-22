import { afterEach, beforeAll, expect, jest, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import type { ExtensionDetailState } from '../src/parts/ExtensionDetailState/ExtensionDetailState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { clearRegistry, register } from '../src/parts/FeatureRegistry/FeatureRegistry.ts'
import * as FileSystemWorker from '../src/parts/FileSystemWorker/FileSystemWorker.ts'
import * as InputName from '../src/parts/InputName/InputName.ts'
import * as LoadContent from '../src/parts/LoadContent/LoadContent.ts'
import * as MarkdownWorker from '../src/parts/MarkdownWorker/MarkdownWorker.ts'

beforeAll(() => {
  // @ts-ignore
  globalThis.location = {
    host: 'lvce-editor.github.io',
    origin: 'https://lvce-editor.github.io',
    protocol: 'https:',
  }
})

afterEach(clearRegistry)

const preferenceKeys = [
  'workbench.colorTheme',
  'workbnech.colorTheme',
  'extensionsShowContents',
  'application.linkProtectionEnabled',
  'extensions.linkBrowser',
]

const isReadmeRender = (invocation: readonly unknown[]): boolean => {
  return invocation[0] === 'Markdown.render' && invocation[1] === '# Test README Content'
}

// Independent RPC calls are issued concurrently, so their order is not fixed.
// Assert the same calls were made, each exactly once.
const expectInvocationsInAnyOrder = (actual: readonly unknown[], expected: unknown[]): void => {
  expect(actual).toHaveLength(expected.length)
  expect(actual).toStrictEqual(expect.arrayContaining(expected))
}

test('loadContent - successful load', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getLanguages': () => [{ extensions: ['.js'], id: 'javascript', tokenize: '/extensions/javascript/tokenize.js' }],
  })

  const mockExtension: any = {
    builtin: false,
    description: 'A test extension',
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    uri: '/test/uri',
    version: '1.0.0',
  }

  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readDirWithFileTypes': () => [],
    'FileSystem.readFile': () => {
      return '# Test README Content'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.getVirtualDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.render': () => {
      return '<h1>Test README Content</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    assetDir: '/test/assets',
    uri: 'extension-detail://test-extension',
    width: 800,
  }

  const result: ExtensionDetailState = await LoadContent.loadContent(state, 1, { selectedTab: InputName.Changelog }, true)

  expect(mockMarkdownRpc.invocations).toContainEqual([
    'Markdown.render',
    '# Test README Content',
    expect.objectContaining({
      extensionId: 'test-extension',
      languages: [{ extensions: ['.js'], id: 'javascript', tokenize: '/extensions/javascript/tokenize.js' }],
    }),
  ])
  expect(result).not.toHaveProperty('languages')
  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.getLanguages', 1, '/test/assets'])
  expect(result.extension).toStrictEqual(mockExtension)
  expect(result.selectedTab).toBe('Details')
  expect(result.name).toBe('Test Extension')
  expect(result.description).toBe('A test extension')
  expect(result.extensionId).toBe('test-extension')
  expect(result.extensionVersion).toBe('1.0.0')
  expect(result.cacheName).toBe('test-app/extension-readme-markdown-cache')
  // expect(result.isBuiltin).toBe(false)
  expect(result.folderSize).toBe(0)
  expect(result.baseUrl).toBe('/test/path')
  expect(result.extensionUri).toBe('https://lvce-editor.github.io/test/uri')
  expect(result.iconSrc).toBeDefined()
  expect(result.detailsVirtualDom).toBeDefined()
  expect(result.features).toBeDefined()
  expect(result.categories).toBeDefined()
  expect(result.resources).toBeDefined()
  expect(result.installationEntries).toBeDefined()
  expect(result.marketplaceEntries).toBeDefined()
  expect(result.displaySize).toBeDefined()
  expect(result.sizeValue).toBeDefined()
  expect(result.hasColorTheme).toBeDefined()
  expect(result.settingsButtonEnabled).toBe(true)
  expectInvocationsInAnyOrder(mockRendererRpc.invocations, [
    ['ExtensionManagement.getExtension', 'test-extension'],
    ['Preferences.getMany', preferenceKeys],
    ['Layout.getApplicationName'],
    ['Layout.getCommit'],
  ])
  expect(mockFileSystemRpc.invocations).toStrictEqual([
    ['FileSystem.exists', 'https://lvce-editor.github.io/test/uri/README.md'],
    ['FileSystem.exists', 'https://lvce-editor.github.io/test/uri/CHANGELOG.md'],
    ['FileSystem.readFile', 'https://lvce-editor.github.io/test/uri/README.md'],
    ['FileSystem.readDirWithFileTypes', '/test/uri'],
  ])
  expect(mockMarkdownRpc.invocations.length).toBeGreaterThan(0)
})

test('loadContent - uses configured readme and changelog file names', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getLanguages': () => [],
  })

  const mockExtension: any = {
    builtin: false,
    description: 'A test extension',
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    uri: '/test/uri',
    version: '1.0.0',
  }

  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readDirWithFileTypes': () => [],
    'FileSystem.readFile': () => {
      return '# Test README Content'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.getVirtualDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.render': () => {
      return '<h1>Test README Content</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    assetDir: '/test/assets',
    changelogFileName: 'HISTORY.md',
    readmeFileName: 'MANUAL.md',
    uri: 'extension-detail://test-extension',
    width: 800,
  }

  const result: ExtensionDetailState = await LoadContent.loadContent(state, 1, { selectedTab: InputName.Details }, true)

  expect(result.readmeUri).toBe('https://lvce-editor.github.io/test/uri/MANUAL.md')
  expect(result.changelogFileName).toBe('HISTORY.md')
  expect(result.readmeFileName).toBe('MANUAL.md')
  expect(mockFileSystemRpc.invocations).toStrictEqual([
    ['FileSystem.exists', 'https://lvce-editor.github.io/test/uri/MANUAL.md'],
    ['FileSystem.exists', 'https://lvce-editor.github.io/test/uri/HISTORY.md'],
    ['FileSystem.readFile', 'https://lvce-editor.github.io/test/uri/MANUAL.md'],
    ['FileSystem.readDirWithFileTypes', '/test/uri'],
  ])
  expect(mockMarkdownRpc.invocations.length).toBeGreaterThan(0)
  expect(mockRendererRpc.invocations).toContainEqual(['ExtensionManagement.getExtension', 'test-extension'])
  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.getLanguages', 1, '/test/assets'])
})

test('loadContent - extension not found', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return undefined
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://non-existent-extension',
  }

  const result = await LoadContent.loadContent(state, 1, {})

  expect(result).toMatchObject({
    errorMessage: 'The extension "non-existent-extension" is not available in this version of LVCE Editor.',
    errorTitle: 'Unable to load extension',
    extensionId: 'non-existent-extension',
    initial: false,
  })
  expect(mockRpc.invocations).toStrictEqual([['ExtensionManagement.getExtension', 'non-existent-extension']])
})

test('loadContent - unexpected load error', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return {
        id: 'test-extension',
        name: 'Test Extension',
        path: '/test/path',
      }
    },
    'Preferences.getMany': () => {
      throw new Error('Network request failed')
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }

  const result = await LoadContent.loadContent(state, 1, {})

  expect(result).toMatchObject({
    errorMessage: 'The extension details could not be loaded: Network request failed',
    errorTitle: 'Unable to load extension',
    extensionId: 'test-extension',
    initial: false,
  })
  expect(mockRpc.invocations).toStrictEqual(
    expect.arrayContaining([
      ['ExtensionManagement.getExtension', 'test-extension'],
      ['Preferences.getMany', preferenceKeys],
    ]),
  )
})

test('loadContent - error in a parallel branch produces the same error state', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getLanguages': () => [],
  })
  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return {
        id: 'test-extension',
        name: 'Test Extension',
        path: '/test/path',
        uri: '/test/uri',
      }
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })
  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readDirWithFileTypes': () => [],
    'FileSystem.readFile': () => {
      return '# Test README Content'
    },
  })
  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.getVirtualDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.render': () => {
      throw new Error('Markdown render failed')
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }

  const result = await LoadContent.loadContent(state, 1, {}, true)

  expect(result).toMatchObject({
    errorMessage: 'The extension details could not be loaded: Markdown render failed',
    errorTitle: 'Unable to load extension',
    extensionId: 'test-extension',
    initial: false,
  })
  expect(mockExtensionManagementRpc.invocations.length).toBeGreaterThan(0)
  expect(mockRendererRpc.invocations).toContainEqual(['Layout.getCommit'])
  expect(mockFileSystemRpc.invocations.length).toBeGreaterThan(0)
  expect(mockMarkdownRpc.invocations).toContainEqual(['Markdown.render', '# Test README Content', expect.anything()])
})

test('loadContent - with builtin extension', async () => {
  const mockExtension: any = {
    description: 'A builtin extension',
    id: 'builtin.language-basics-java',
    name: 'Builtin Extension',
    path: '/test/path',
    version: '1.0.0',
  }

  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 2048
    },
    'FileSystem.readFile': () => {
      return '# Builtin README Content'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return [{ children: ['Builtin README Content'], type: 'h1' }]
    },
    'Markdown.getVirtualDom': () => {
      return [{ children: ['Builtin README Content'], type: 'h1' }]
    },
    'Markdown.render': () => {
      return '<h1>Builtin README Content</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://builtin.language-basics-java',
  }

  const result: ExtensionDetailState = await LoadContent.loadContent(state, 1, {})

  expect(result.extension).toStrictEqual(mockExtension)
  expect(result.badge).toBe('builtin')
  expect(result.marketplaceEntries).toStrictEqual([])
  expectInvocationsInAnyOrder(mockRendererRpc.invocations, [
    ['ExtensionManagement.getExtension', 'builtin.language-basics-java'],
    ['Preferences.getMany', preferenceKeys],
    ['Layout.getApplicationName'],
    ['Layout.getCommit'],
  ])
  expect(mockFileSystemRpc.invocations.length).toBeGreaterThan(0)
  expect(mockMarkdownRpc.invocations.length).toBeGreaterThan(0)
})

test('loadContent - selects first available feature when saved feature is unavailable', async () => {
  const mockExtension: any = {
    builtin: false,
    description: 'A test extension',
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    version: '1.0.0',
  }

  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readFile': () => {
      return '# Test README Content'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.getVirtualDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.render': () => {
      return '<h1>Test README Content</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }

  register({
    getDetails: jest.fn(async (): Promise<object> => ({})),
    getLabel: (): string => 'Feature 1',
    getVirtualDom: jest.fn((): any[] => []),
    id: 'feature-1',
    isEnabled: jest.fn((): boolean => true),
  })
  register({
    getDetails: jest.fn(async (): Promise<object> => ({})),
    getLabel: (): string => 'Feature 2',
    getVirtualDom: jest.fn((): any[] => []),
    id: 'feature-2',
    isEnabled: jest.fn((): boolean => true),
  })

  const savedState: any = {
    selectedFeature: 'unavailable-feature',
    selectedTab: 'details',
  }

  const result: ExtensionDetailState = await LoadContent.loadContent(state, 1, savedState)

  expect(result.selectedFeature).toBe('feature-1')
  expect(result.features).toStrictEqual([
    {
      id: 'feature-1',
      label: 'Feature 1',
      selected: true,
    },
    {
      id: 'feature-2',
      label: 'Feature 2',
      selected: false,
    },
  ])
  expect(result.selectedTab).toBe('details')
  expectInvocationsInAnyOrder(mockRendererRpc.invocations, [
    ['ExtensionManagement.getExtension', 'test-extension'],
    ['Preferences.getMany', preferenceKeys],
    ['Layout.getApplicationName'],
    ['Layout.getCommit'],
  ])
  expect(mockFileSystemRpc.invocations.length).toBeGreaterThan(0)
  expect(mockMarkdownRpc.invocations.filter(isReadmeRender)).toHaveLength(0)
})

test('loadContent - loads the selected feature details when restoring the features tab', async () => {
  const mockExtension: any = {
    builtin: false,
    colorThemes: [{ id: 'test-theme', label: 'Test Theme' }],
    description: 'A test theme extension',
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    version: '1.0.0',
  }
  const themesMarkdownDom: any[] = [{ children: ['Themes'], type: 'h1' }]
  const getDetails = jest.fn(
    async (_extension: any, _baseUrl: string, _locationProtocol: string, _cacheName: string): Promise<{ themesMarkdownDom: any[] }> => {
      return {
        themesMarkdownDom,
      }
    },
  )

  register({
    getDetails,
    getLabel: (): string => 'Themes',
    getVirtualDom: jest.fn((): any[] => []),
    id: InputName.Theme,
    isEnabled: jest.fn((): boolean => true),
  })

  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readFile': () => {
      return '# Test README Content'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.getVirtualDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.render': () => {
      return '<h1>Test README Content</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }
  const savedState = {
    selectedFeature: InputName.Theme,
    selectedTab: InputName.Features,
  }

  const result = await LoadContent.loadContent(state, 1, savedState)

  expect(result.selectedFeature).toBe(InputName.Theme)
  expect(result.selectedTab).toBe(InputName.Features)
  expect(result.themesMarkdownDom).toBe(themesMarkdownDom)
  expect(getDetails).toHaveBeenCalledWith(mockExtension, '/test/path', 'https:', 'test-app/extension-readme-markdown-cache')
  expect(mockRendererRpc.invocations.length).toBeGreaterThan(0)
  expect(mockFileSystemRpc.invocations.length).toBeGreaterThan(0)
  expect(mockMarkdownRpc.invocations.filter(isReadmeRender)).toHaveLength(0)
})

test('loadContent - loads changelog content when restoring the changelog tab', async () => {
  const mockExtension: any = {
    builtin: false,
    description: 'A test extension',
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    uri: 'https://example.com/test/uri',
    version: '1.0.0',
  }
  const changelogContent = '# Changelog\n\n## Version 1.0.0'
  const changelogDom = [{ childCount: 1, type: 1 }]

  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readFile': (uri: string) => {
      return uri.endsWith('/CHANGELOG.md') ? changelogContent : '# Test README Content'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return changelogDom
    },
    'Markdown.getVirtualDom': () => {
      return changelogDom
    },
    'Markdown.render': (markdown: string) => {
      return markdown === changelogContent ? '<h1>Changelog</h1><h2>Version 1.0.0</h2>' : '<h1>Test README Content</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }
  const savedState = {
    selectedTab: InputName.Changelog,
  }

  const result = await LoadContent.loadContent(state, 1, savedState)

  expect(result.selectedTab).toBe(InputName.Changelog)
  expect(result.changelogVirtualDom.length).toBeGreaterThan(0)
  expect(mockFileSystemRpc.invocations).toContainEqual(['FileSystem.readFile', 'https://example.com/test/uri/CHANGELOG.md'])
  expect(mockMarkdownRpc.invocations).toContainEqual([
    'Markdown.render',
    changelogContent,
    expect.objectContaining({ baseUrl: '/test/path', locationProtocol: 'https:' }),
  ])
  expect(mockRendererRpc.invocations.length).toBeGreaterThan(0)
})

test('loadContent - with different platform', async () => {
  const mockExtension: any = {
    builtin: false,
    description: 'A test extension',
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    uri: 'https://lvce-editor.github.io/remote/test/uri',
    version: '1.0.0',
  }

  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map((key) => key !== 'extensionsShowContents')
    },
  })

  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': (uri: string) => {
      return !uri.endsWith('/README.md') && !uri.endsWith('/CHANGELOG.md')
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readFile': () => {
      return '# Test README Content'
    },
  })

  using mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.getVirtualDom': () => {
      return [{ children: ['Test README Content'], type: 'h1' }]
    },
    'Markdown.render': () => {
      return '<h1>Test README Content</h1>'
    },
  })

  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
    width: 0,
  }

  const result: ExtensionDetailState = await LoadContent.loadContent(state, 1, { selectedTab: InputName.Contents })

  expect(result.extension).toStrictEqual(mockExtension)
  expectInvocationsInAnyOrder(mockRendererRpc.invocations, [
    ['ExtensionManagement.getExtension', 'test-extension'],
    ['Preferences.getMany', preferenceKeys],
    ['Layout.getApplicationName'],
    ['Layout.getCommit'],
  ])
  expect(mockFileSystemRpc.invocations.length).toBeGreaterThan(0)
  expect(mockMarkdownRpc.invocations.length).toBeGreaterThan(0)
})

const createReadmeOnlyMocks = (): {
  mockExtension: any
  mockFileSystemRpc: ReturnType<typeof FileSystemWorker.registerMockRpc>
  mockMarkdownRpc: ReturnType<typeof MarkdownWorker.registerMockRpc>
  mockRendererRpc: ReturnType<typeof RendererWorker.registerMockRpc>
} => {
  const mockExtension: any = {
    builtin: false,
    description: 'A test extension',
    id: 'test-extension',
    name: 'Test Extension',
    path: '/test/path',
    uri: 'https://example.com/test/uri',
    version: '1.0.0',
  }
  const mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return mockExtension
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': (keys: readonly string[]) => {
      return keys.map(() => true)
    },
  })
  const mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => {
      return true
    },
    'FileSystem.getFolderSize': () => {
      return 1024
    },
    'FileSystem.readFile': (uri: string) => {
      return uri.endsWith('/CHANGELOG.md') ? '# Changelog\n\n## Version 1.0.0' : '# Test README Content'
    },
  })
  const mockMarkdownRpc = MarkdownWorker.registerMockRpc({
    'Markdown.getMarkdownDom': () => {
      return []
    },
    'Markdown.getVirtualDom': () => {
      return [{ childCount: 0, type: 1 }]
    },
    'Markdown.render': () => {
      return '<h1>Test README Content</h1>'
    },
  })
  return { mockExtension, mockFileSystemRpc, mockMarkdownRpc, mockRendererRpc }
}

test('loadContent - does not render the readme when restoring the changelog tab', async () => {
  const { mockFileSystemRpc, mockMarkdownRpc, mockRendererRpc } = createReadmeOnlyMocks()
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }

  const result = await LoadContent.loadContent(state, 1, { selectedTab: InputName.Changelog })

  expect(result.selectedTab).toBe(InputName.Changelog)
  expect(result.detailsVirtualDom).toStrictEqual([])
  expect(mockMarkdownRpc.invocations.filter(isReadmeRender)).toHaveLength(0)
  expect(mockFileSystemRpc.invocations).toContainEqual(['FileSystem.readFile', 'https://example.com/test/uri/README.md'])
  expect(mockRendererRpc.invocations.length).toBeGreaterThan(0)
})

test('loadContent - loads the raw readme without rendering it when restoring the contents tab', async () => {
  const { mockMarkdownRpc } = createReadmeOnlyMocks()
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }

  const result = await LoadContent.loadContent(state, 1, { selectedTab: InputName.Contents })

  expect(result.selectedTab).toBe(InputName.Contents)
  expect(result.contentFileContent).toBe('# Test README Content')
  expect(result.detailsVirtualDom).toStrictEqual([])
  expect(mockMarkdownRpc.invocations.filter(isReadmeRender)).toHaveLength(0)
})

test('loadContent - still renders the readme when restoring the details tab', async () => {
  const { mockMarkdownRpc } = createReadmeOnlyMocks()
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }

  const result = await LoadContent.loadContent(state, 1, { selectedTab: InputName.Details })

  expect(result.selectedTab).toBe(InputName.Details)
  expect(result.detailsVirtualDom.length).toBeGreaterThan(0)
  expect(mockMarkdownRpc.invocations.filter(isReadmeRender)).toHaveLength(1)
})

test('loadContent - loads all preferences with one call', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getLanguages': () => [],
  })
  using mockRendererRpc = RendererWorker.registerMockRpc({
    'ExtensionManagement.getExtension': () => {
      return { id: 'test-extension', name: 'Test Extension', path: '/test/path', uri: '/test/uri' }
    },
    'Layout.getApplicationName': () => {
      return 'test-app'
    },
    'Layout.getCommit': () => {
      return 'test-commit'
    },
    'Preferences.getMany': () => {
      return ['dark-theme', 'legacy-theme', 'true', true, 'simpleBrowser']
    },
  })
  using mockFileSystemRpc = FileSystemWorker.registerMockRpc({
    'FileSystem.exists': () => false,
    'FileSystem.getFolderSize': () => 0,
    'FileSystem.readDirWithFileTypes': () => [],
  })
  const state: ExtensionDetailState = {
    ...createDefaultState(),
    uri: 'extension-detail://test-extension',
  }

  const result = await LoadContent.loadContent(state, 1, {})

  expect(result.errorMessage).toBe('')
  expect(result.currentColorThemeId).toBe('dark-theme')
  expect(result.contentsEnabled).toBe(true)
  expect(result.linkProtectionEnabled).toBe(true)
  expect(result.linkBrowser).toBe('simpleBrowser')
  const preferenceInvocations = mockRendererRpc.invocations.filter((invocation) => invocation[0].startsWith('Preferences.'))
  expect(preferenceInvocations).toStrictEqual([['Preferences.getMany', preferenceKeys]])
  expect(mockExtensionManagementRpc.invocations.length).toBeGreaterThan(0)
  expect(mockFileSystemRpc.invocations.length).toBeGreaterThan(0)
})

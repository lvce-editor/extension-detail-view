import { PlatformType } from '@lvce-editor/constants'
import type { ContentEntry } from '../ContentEntry/ContentEntry.ts'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import type { HeaderData } from '../HeaderData/HeaderData.ts'
import type { Tab } from '../Tab/Tab.ts'
import { existsFile } from '../ExistsFile/ExistsFile.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'
import * as ExtensionManagement from '../ExtensionManagement/ExtensionManagement.ts'
import { ExtensionNotFoundError } from '../ExtensionNotFoundError/ExtensionNotFoundError.ts'
import * as FeatureRegistry from '../FeatureRegistry/FeatureRegistry.ts'
import { getApplicationName } from '../GetApplicationName/GetApplicationName.ts'
import * as GetBaseUrl from '../GetBaseUrl/GetBaseUrl.ts'
import { getColorThemeId, getColorThemeLabel } from '../GetColorThemeId/GetColorThemeId.ts'
import { getCommit } from '../GetCommit/GetCommit.ts'
import { getContentsEnabled } from '../GetContentsEnabled/GetContentsEnabled.ts'
import { getCurrentColorTheme } from '../GetCurrentColorThemeId/GetCurrentColorThemeId.ts'
import { getErrorMessage } from '../GetErrorMessage/GetErrorMessage.ts'
import { getExtensionDetailButtons } from '../GetExtensionDetailButtons/GetExtensionDetailButtons.ts'
import { getExtensionIdFromUri } from '../GetExtensionIdFromUri/GetExtensionIdFromUri.ts'
import { getExtensionUri } from '../GetExtensionUri/GetExtensionUri.ts'
import { getGithubRepository } from '../GetGithubRepository/GetGithubRepository.ts'
import { getLinkProtectionEnabled } from '../GetLinkProtectionEnabled/GetLinkProtectionEnabled.ts'
import { getMarkdownVirtualDom } from '../GetMarkdownVirtualDom/GetMarkdownVirtualDom.ts'
import { getOpenUri } from '../GetOpenUri/GetOpenUri.ts'
import { getResponsiveLayout } from '../GetResponsiveLayout/GetResponsiveLayout.ts'
import { getSyntaxLanguages } from '../GetSyntaxLanguages/GetSyntaxLanguages.ts'
import * as GetTabs from '../GetTabs/GetTabs.ts'
import * as GetViewletSize from '../GetViewletSize/GetViewletSize.ts'
import * as InputName from '../InputName/InputName.ts'
import * as InputSource from '../InputSource/InputSource.ts'
import { isBuiltinExtension } from '../IsBuiltinExtension/IsBuiltinExtension.ts'
import * as LoadContentEntries from '../LoadContentEntries/LoadContentEntries.ts'
import * as LoadHeaderContent from '../LoadHeaderContent/LoadHeaderContent.ts'
import * as GetExtensionReadme from '../LoadReadmeContent/LoadReadmeContent.ts'
import { loadSideBarContent } from '../LoadSideBarContent/LoadSideBarContent.ts'
import * as ParseCreated from '../ParseCreated/ParseCreated.ts'
import * as ParseLastUpdated from '../ParseLastUpdated/ParseLastUpdated.ts'
import * as Path from '../Path/Path.ts'
import * as RenderMarkdown from '../RenderMarkdown/RenderMarkdown.ts'
import * as RestoreState from '../RestoreState/RestoreState.ts'
import * as SelectFeature from '../SelectFeature/SelectFeature.ts'
import * as SelectTabChangelog from '../SelectTabChangelog/SelectTabChangelog.ts'

const isEnabled = (tab: Tab): boolean => {
  return tab.enabled
}

const getContentUri = (uri: string): string => {
  if (!uri.startsWith('http://') && !uri.startsWith('https://')) {
    return uri
  }
  const openUri = getOpenUri(uri)
  return openUri.startsWith('/') ? `file://${encodeURI(openUri)}` : uri
}

// Runs independent lookups concurrently. If several fail, rethrows the first failure in declaration order,
// matching the error the previous sequential awaits reported.
const settleInOrder = async <T extends readonly unknown[] | []>(values: T): Promise<{ -readonly [P in keyof T]: Awaited<T[P]> }> => {
  const results = await Promise.allSettled(values)
  const fulfilledValues = results.map((result) => {
    if (result.status === 'rejected') {
      throw result.reason
    }
    return result.value
  })
  return fulfilledValues as unknown as { -readonly [P in keyof T]: Awaited<T[P]> }
}

const loadContentInternal = async (
  state: ExtensionDetailState,
  platform: number,
  savedState: unknown,
  isTest: boolean = false,
): Promise<ExtensionDetailState> => {
  if (isTest) {
    savedState = undefined
  }
  const { assetDir, uri, width } = state
  const id = getExtensionIdFromUri(uri)
  const extension = await ExtensionManagement.getExtension(id, platform)
  if (!extension) {
    throw new ExtensionNotFoundError(id)
  }
  const headerData: HeaderData = LoadHeaderContent.loadHeaderContent(state, platform, extension)
  const {
    badge,
    description,
    downloadCount,
    extensionId,
    extensionUri: unresolvedExtensionUri,
    extensionVersion,
    hasColorTheme,
    iconSrc,
    name,
    rating,
  } = headerData
  const extensionUri = getExtensionUri(unresolvedExtensionUri, platform, location.origin)
  const readmeUri = Path.join(extensionUri, 'README.md')
  const changelogUrl = Path.join(extensionUri, 'CHANGELOG.md')
  const contentUri = getContentUri(unresolvedExtensionUri)
  const baseUrl = GetBaseUrl.getBaseUrl(extension.path, platform)
  // TODO maybe pass these as arguments also
  const locationProtocol = location.protocol
  const locationHost = location.host
  const isBuiltin = isBuiltinExtension(extension)
  const showSizeLink = platform !== PlatformType.Web
  const created = ParseCreated.parseCreated(extension)
  const lastUpdated = ParseLastUpdated.parseLastUpdated(extension)
  // These lookups do not depend on each other, so they run concurrently.
  const [currentColorThemeId, applicationName, commit, languages, contentsEnabled, linkProtectionEnabled, hasReadme, hasChangelog] =
    await settleInOrder([
      getCurrentColorTheme(),
      getApplicationName(),
      getCommit(),
      getSyntaxLanguages(platform, assetDir),
      getContentsEnabled(),
      getLinkProtectionEnabled(),
      existsFile(readmeUri),
      existsFile(changelogUrl),
    ])
  const cacheName = `${applicationName}/extension-readme-markdown-cache`
  const { changelogScrollTop, readmeScrollTop, selectedFeature, selectedTab } = RestoreState.restoreState(savedState)
  const normalizedSelectedTab = !contentsEnabled && selectedTab === InputName.Contents ? InputName.Details : selectedTab
  const loadReadme = async (): Promise<{ detailsVirtualDom: Awaited<ReturnType<typeof getMarkdownVirtualDom>>; readmeContent: string }> => {
    // The raw readme is always needed for the Contents tab, but the markdown render is only displayed on the Details tab.
    // selectTabDetails renders it lazily when the user switches to Details.
    const readmeContent = hasReadme ? await GetExtensionReadme.loadReadmeContent(readmeUri) : ExtensionDetailStrings.noReadmeFound()
    if (normalizedSelectedTab !== InputName.Details) {
      return { detailsVirtualDom: [], readmeContent }
    }
    const readmeHtml = await RenderMarkdown.renderMarkdown(
      readmeContent,
      {
        baseUrl,
        commit,
        extensionId,
        languages,
        linksExternal: true,
        locationProtocol,
      },
      cacheName,
    )
    const detailsVirtualDom = await getMarkdownVirtualDom(readmeHtml, {
      readmeContextMenuEnabled: true,
      scrollToTopEnabled: true,
    })
    return { detailsVirtualDom, readmeContent }
  }
  const loadContentEntriesResult = async (): Promise<{ contentEntries: readonly ContentEntry[]; contentError: string }> => {
    if (!contentsEnabled) {
      return { contentEntries: [], contentError: '' }
    }
    try {
      const contentEntries = await LoadContentEntries.loadContentEntries(contentUri)
      return { contentEntries, contentError: '' }
    } catch (error) {
      return { contentEntries: [], contentError: String(error) }
    }
  }
  const [{ detailsVirtualDom, readmeContent }, { contentEntries, contentError }, sideBarContent] = await settleInOrder([
    loadReadme(),
    loadContentEntriesResult(),
    loadSideBarContent(extensionId, extensionVersion, extensionUri, isBuiltin, extension, showSizeLink, created, lastUpdated),
  ])
  const { categories, displaySize, folderSize, installationEntries, marketplaceEntries, resources } = sideBarContent
  const disabled = extension?.disabled
  const extensionColorThemeId = getColorThemeId(extension) || ''
  const extensionColorThemeLabel = getColorThemeLabel(extension) || ''
  const buttons = getExtensionDetailButtons(
    hasColorTheme,
    isBuiltin,
    disabled,
    extensionColorThemeId,
    extensionColorThemeLabel,
    currentColorThemeId,
    extension.hasWorkspace === true,
  )
  const size = GetViewletSize.getViewletSize(width)
  const features = FeatureRegistry.getFeatures(selectedFeature || InputName.Theme, extension)
  const actualSelectedFeature = features.find((feature) => feature.selected)?.id || ''
  const hasFeatures = features.length > 0
  const hasGithubReleases = Boolean(getGithubRepository(extension))
  const tabs: readonly Tab[] = GetTabs.getTabs(normalizedSelectedTab, hasReadme, hasFeatures, hasChangelog || hasGithubReleases, contentsEnabled)
  const enabledTabs = tabs.filter(isEnabled)
  const contentReadmeUri = contentEntries.find((entry) => entry.name === 'README.md')?.uri || ''
  const sizeValue = GetViewletSize.getViewletSize(width || 0)
  const loadedState: ExtensionDetailState = {
    ...state,
    badge,
    baseUrl,
    buttons,
    cacheName,
    categories,
    changelogScrollTop,
    commit,
    contentEntries,
    contentError,
    contentFileContent: hasReadme ? readmeContent : '',
    contentSelectedUri: hasReadme ? contentReadmeUri : '',
    contentsEnabled,
    created,
    currentColorThemeId,
    description,
    detailsVirtualDom,
    disabled,
    displaySize,
    downloadCount,
    errorMessage: '',
    errorTitle: '',
    extension,
    extensionId,
    extensionUri,
    extensionVersion,
    features,
    folderSize,
    hasColorTheme,
    hasReadme,
    iconSrc,
    initial: false,
    installationEntries,
    lastUpdated,
    linkProtectionEnabled,
    locationHost,
    locationProtocol,
    marketplaceEntries,
    name,
    ...getResponsiveLayout(width),
    platform,
    rating,
    readmeScrollTop,
    readmeUri,
    resources,
    scrollSource: InputSource.Script,
    scrollToTopButtonEnabled: true,
    selectedFeature: actualSelectedFeature,
    selectedTab: normalizedSelectedTab,
    settingsButtonEnabled: true,
    showSizeLink,
    sizeOnDisk: size,
    sizeValue,
    tabs: enabledTabs,
  }
  if (selectedTab === InputName.Features) {
    return SelectFeature.selectFeature(loadedState, actualSelectedFeature)
  }
  if (selectedTab === InputName.Changelog) {
    return SelectTabChangelog.selectTabChangelog(loadedState)
  }
  return loadedState
}

export const loadContent = async (
  state: ExtensionDetailState,
  platform: number,
  savedState: unknown,
  isTest: boolean = false,
): Promise<ExtensionDetailState> => {
  const { uri } = state
  try {
    return await loadContentInternal(state, platform, savedState, isTest)
  } catch (error) {
    const extensionId = getExtensionIdFromUri(uri)
    const errorMessage =
      error instanceof ExtensionNotFoundError
        ? ExtensionDetailStrings.extensionNotAvailable(extensionId)
        : ExtensionDetailStrings.unableToLoadExtensionWithError(getErrorMessage(error))
    return {
      ...state,
      errorMessage,
      errorTitle: ExtensionDetailStrings.unableToLoadExtension(),
      extensionId,
      initial: false,
    }
  }
}

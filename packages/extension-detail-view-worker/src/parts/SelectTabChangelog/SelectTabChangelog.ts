import type { AsyncCommandContext } from '@lvce-editor/viewlet-registry'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { ExtensionDetailState } from '../ExtensionDetailState/ExtensionDetailState.ts'
import type { SyntaxLanguage } from '../SyntaxLanguage/SyntaxLanguage.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'
import * as GetChangelogVirtualDom from '../GetChangelogVirtualDom/GetChangelogVirtualDom.ts'
import { getGithubReleasesMarkdown } from '../GetGithubReleasesMarkdown/GetGithubReleasesMarkdown.ts'
import { getGithubRepository } from '../GetGithubRepository/GetGithubRepository.ts'
import { addScrollToTopVirtualDom, getMarkdownVirtualDom } from '../GetMarkdownVirtualDom/GetMarkdownVirtualDom.ts'
import { getNodeChildCount } from '../GetNodeChildCount/GetNodeChildCount.ts'
import { getSyntaxLanguages } from '../GetSyntaxLanguages/GetSyntaxLanguages.ts'
import { GithubReleasesError } from '../GithubReleasesError/GithubReleasesError.ts'
import * as InputName from '../InputName/InputName.ts'
import * as LoadChangelogContent from '../LoadChangelogContent/LoadChangelogContent.ts'
import { loadGithubReleases } from '../LoadGithubReleases/LoadGithubReleases.ts'
import * as RenderMarkdown from '../RenderMarkdown/RenderMarkdown.ts'

const getTabsForChangelog = ({ tabs }: ExtensionDetailState): ExtensionDetailState['tabs'] => {
  return tabs.map((tab) => ({
    ...tab,
    selected: tab.name === InputName.Changelog,
  }))
}

const getLoadingChangelogDom = (): readonly VirtualDomNode[] => {
  return GetChangelogVirtualDom.getChangelogVirtualDom([
    {
      childCount: 0,
      text: ExtensionDetailStrings.loading(),
      type: VirtualDomElements.Text,
    },
  ])
}

const hasLoadedChangelog = ({ changelogVirtualDom }: ExtensionDetailState): boolean => {
  return changelogVirtualDom.length > 1 && changelogVirtualDom.every((node) => node.text !== ExtensionDetailStrings.loading())
}

export const selectTabChangelogWithContext = async (context: AsyncCommandContext<ExtensionDetailState>): Promise<void> => {
  const state = context.getState()
  const { changelogVirtualDom, selectedTab } = state
  if (selectedTab === InputName.Changelog && changelogVirtualDom.length > 1) {
    return
  }
  const isChangelogCachedInState = hasLoadedChangelog(state)
  const loadingState = await context.updateState((currentState) => ({
    ...currentState,
    changelogVirtualDom: isChangelogCachedInState ? currentState.changelogVirtualDom : getLoadingChangelogDom(),
    selectedTab: InputName.Changelog,
    tabs: getTabsForChangelog(currentState),
  }))
  if (isChangelogCachedInState) {
    return
  }
  const result = await selectTabChangelog(loadingState)
  await context.updateState((currentState) => {
    if (currentState.selectedTab !== InputName.Changelog) {
      return currentState
    }
    return {
      ...currentState,
      changelogVirtualDom: result.changelogVirtualDom,
    }
  })
}

const releaseBatchSize = 100
const githubIssueLinkRegex = /<a([^>]*?)href="(https:\/\/github\.com\/[^/"\s]+\/[^/"\s]+\/(?:issues|pull)\/(\d+))"([^>]*)>\2<\/a>/g

const renderChangelogMarkdown = async (
  markdown: string,
  options: Parameters<typeof RenderMarkdown.renderMarkdown>[1],
  cacheName: string,
): Promise<string> => {
  const html = await RenderMarkdown.renderMarkdown(markdown, options, cacheName)
  return html.replaceAll(githubIssueLinkRegex, '<a$1href="$2"$4>#$3</a>')
}

const mergeMarkdownVirtualDoms = (chunks: readonly (readonly VirtualDomNode[])[]): readonly VirtualDomNode[] => {
  let root: VirtualDomNode | undefined
  const children: VirtualDomNode[] = []
  for (const chunk of chunks) {
    // A chunk can be empty.
    const [chunkRoot, ...chunkChildren] = chunk as readonly [VirtualDomNode | undefined, ...VirtualDomNode[]]
    if (!chunkRoot) {
      continue
    }
    root = root ? { ...root, childCount: getNodeChildCount(root) + getNodeChildCount(chunkRoot) } : chunkRoot
    children.push(...chunkChildren)
  }
  return root ? [root, ...children] : []
}

const renderGithubReleases = async (
  result: Awaited<ReturnType<typeof loadGithubReleases>>,
  githubRepository: NonNullable<ReturnType<typeof getGithubRepository>>,
  cacheName: string,
  languages: readonly SyntaxLanguage[],
  locationProtocol: string,
): Promise<readonly VirtualDomNode[]> => {
  const chunks: VirtualDomNode[][] = []
  const { isTruncated, releases } = result
  const releaseGroups =
    releases.length === 0
      ? [[]]
      : Array.from({ length: Math.ceil(releases.length / releaseBatchSize) }, (_, index) => {
          return releases.slice(index * releaseBatchSize, (index + 1) * releaseBatchSize)
        })
  const baseUrl = `https://github.com/${githubRepository.owner}/${githubRepository.repository}/blob/HEAD/`
  for (const [index, releaseGroup] of releaseGroups.entries()) {
    const limitMessage =
      index === 0 && isTruncated
        ? `> Showing the newest ${releases.length} GitHub releases. Older releases are not displayed to keep the editor responsive.\n\n`
        : ''
    const markdown = limitMessage + getGithubReleasesMarkdown(releaseGroup, githubRepository)
    const html = await renderChangelogMarkdown(markdown, { baseUrl, languages, linksExternal: true, locationProtocol }, cacheName)
    chunks.push([...(await getMarkdownVirtualDom(html))])
  }
  return addScrollToTopVirtualDom(mergeMarkdownVirtualDoms(chunks))
}

export const selectTabChangelog = async (state: ExtensionDetailState): Promise<ExtensionDetailState> => {
  const { assetDir, baseUrl, cacheName, changelogFileName, extension, extensionUri, locationProtocol, platform } = state
  const languages = await getSyntaxLanguages(platform, assetDir)
  const githubRepository = getGithubRepository(extension)
  let changelogDom: readonly VirtualDomNode[]
  if (githubRepository) {
    try {
      const result = await loadGithubReleases(githubRepository)
      changelogDom = await renderGithubReleases(result, githubRepository, cacheName, languages, locationProtocol)
    } catch (error) {
      const message = error instanceof GithubReleasesError ? error.message : 'GitHub releases could not be loaded. Please try again later.'
      const html = await renderChangelogMarkdown(
        `# Changelog\n\n${message}`,
        { baseUrl, languages, linksExternal: true, locationProtocol },
        cacheName,
      )
      changelogDom = await getMarkdownVirtualDom(html, { scrollToTopEnabled: true })
    }
  } else {
    const changelogContent = await LoadChangelogContent.loadChangelogContent(extensionUri, changelogFileName)
    const html = await renderChangelogMarkdown(changelogContent, { baseUrl, languages, linksExternal: true, locationProtocol }, cacheName)
    changelogDom = await getMarkdownVirtualDom(html, { scrollToTopEnabled: true })
  }
  const newTabs = getTabsForChangelog(state)
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- tab handlers receive a state snapshot; selectTabWithContext applies the result through context.updateState, and moving the handlers to the context API is a separate refactor
    ...state,
    changelogVirtualDom: changelogDom,
    selectedTab: InputName.Changelog,
    tabs: newTabs,
  }
}

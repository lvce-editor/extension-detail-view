import type { Extension } from '../Extension/Extension.ts'
import type { SecurityEntry } from '../SecurityEntry/SecurityEntry.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'

const externalProtocols = new Set(['http:', 'https:', 'ws:', 'wss:'])
const whitespaceRegex = /\s+/

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === 'string' && value.length > 0
}

const getDirectiveSources = (policies: readonly unknown[], directiveName: string): readonly string[] => {
  const sources: string[] = []
  for (const policy of policies) {
    if (typeof policy !== 'string') {
      continue
    }
    for (const directive of policy.split(';')) {
      const [name, ...values] = directive.trim().split(whitespaceRegex)
      if (name === directiveName) {
        sources.push(...values)
      }
    }
  }
  return sources
}

const asArray = (value: unknown): readonly unknown[] => {
  return Array.isArray(value) ? value : []
}

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null
}

const getNestedPolicies = (items: unknown): readonly unknown[] => {
  const policies: unknown[] = []
  for (const item of asArray(items)) {
    if (isRecord(item) && Array.isArray(item.contentSecurityPolicy)) {
      policies.push(...item.contentSecurityPolicy)
    }
  }
  return policies
}

const getIframePolicies = (views: unknown): readonly string[] => {
  const policies: string[] = []
  for (const view of asArray(views)) {
    if (!isRecord(view) || !isRecord(view.iframe)) {
      continue
    }
    const { csp } = view.iframe
    if (typeof csp === 'string') {
      policies.push(csp)
    }
  }
  return policies
}

const getManifestPolicies = (extension: Extension): readonly unknown[] => {
  return [
    ...asArray(extension.contentSecurityPolicy),
    ...getNestedPolicies(extension.rpc),
    ...getNestedPolicies(extension.webViews),
    ...getIframePolicies(extension.views),
  ]
}

const getExternalSources = (policies: readonly unknown[]): readonly string[] => {
  const sources = getDirectiveSources(policies, 'connect-src')
  const externalSources = new Set<string>()
  for (const source of sources) {
    if (source === '*') {
      externalSources.add(source)
      continue
    }
    if (!URL.canParse(source)) {
      // CSP keywords and relative sources are not external services.
      continue
    }
    const url = new URL(source)
    if (externalProtocols.has(url.protocol)) {
      externalSources.add(source)
    }
  }
  return [...externalSources]
}

const getNetworkRequests = (
  hasNodeCode: boolean,
  hasBrowserCode: boolean,
  isIsolated: boolean,
  externalSources: readonly string[],
): readonly string[] => {
  if (hasNodeCode || (hasBrowserCode && !isIsolated) || externalSources.includes('*')) {
    return ['Yes']
  }
  if (externalSources.length > 0) {
    return externalSources
  }
  return ['No']
}

export const getSecurityInfo = (extension: Extension): readonly SecurityEntry[] => {
  const hasNodeCode = isNonEmptyString(extension.main)
  const hasBrowserCode = isNonEmptyString(extension.browser)
  const isIsolated = hasBrowserCode && extension.isolated === true
  const policies = getManifestPolicies(extension)
  const externalSources = getExternalSources(policies)

  return [
    {
      id: 'NetworkRequests',
      label: ExtensionDetailStrings.securityNetworkRequests(),
      values: getNetworkRequests(hasNodeCode, hasBrowserCode, isIsolated, externalSources),
    },
    {
      id: 'CodeExecution',
      label: ExtensionDetailStrings.securityCodeExecution(),
      values: [hasBrowserCode ? 'Yes' : 'No'],
    },
    {
      id: 'TerminalExecution',
      label: ExtensionDetailStrings.securityTerminalExecution(),
      values: [
        Array.isArray(extension.permissions) &&
        extension.permissions.every((permission: unknown) => typeof permission === 'string') &&
        extension.permissions.includes('terminal.execute')
          ? 'Yes'
          : 'No',
      ],
    },
    {
      id: 'NodeJsCodeExecution',
      label: ExtensionDetailStrings.securityNodeJsCodeExecution(),
      values: [hasNodeCode ? 'Yes' : 'No'],
    },
  ]
}

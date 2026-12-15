// Shape of an extension manifest and its marketplace metadata as read by the detail view.
// Manifests are loosely validated, so every field is optional and values that are only
// forwarded or runtime-checked are typed as unknown.

interface ExtensionTheme {
  readonly id?: string
  readonly label: string
  readonly path?: string
}

export interface ExtensionCommand {
  readonly id: string
  readonly label: string
}

export interface ExtensionSetting {
  readonly default?: unknown
  readonly description?: unknown
  readonly id: string
  readonly label?: unknown
}

export interface ExtensionLanguage {
  readonly configuration?: unknown
  readonly extensions?: readonly unknown[]
  readonly id: string
}

export interface ExtensionWebView {
  readonly contentSecurityPolicy?: unknown
  readonly elements?: unknown
  readonly id: string
  readonly selector?: unknown
}

export interface ExtensionJsonValidation {
  readonly fileMatch: string
  readonly schema?: unknown
  readonly url?: unknown
}

interface ExtensionMarketplaceInfo {
  readonly averageRating?: number
  readonly downloadCount?: number | string
  readonly downloads?: number | string
  readonly rating?: number
  readonly ratingCount?: number
  readonly reviewCount?: number
}

export interface Extension extends ExtensionMarketplaceInfo {
  readonly activation?: readonly string[] | null
  readonly browser?: string
  readonly builtin?: boolean
  readonly categories?: readonly string[]
  readonly colorThemes?: readonly ExtensionTheme[]
  readonly commands?: readonly ExtensionCommand[]
  readonly contentSecurityPolicy?: unknown
  readonly dataCollection?: unknown
  readonly description?: string | null
  readonly disabled?: boolean
  readonly hasWorkspace?: boolean
  readonly icon?: string
  readonly iconThemes?: readonly ExtensionTheme[]
  readonly id?: string
  readonly isBuiltin?: boolean
  readonly isolated?: boolean
  readonly jsonValidation?: readonly ExtensionJsonValidation[]
  readonly languages?: readonly ExtensionLanguage[]
  readonly main?: string
  readonly marketplace?: ExtensionMarketplaceInfo
  readonly name?: string
  readonly packageJSON?: ExtensionMarketplaceInfo
  readonly path?: string
  readonly permissions?: readonly unknown[]
  readonly productIconThemes?: readonly ExtensionTheme[]
  readonly publisher?: string
  readonly publisherDisplayName?: string
  readonly [key: string]: unknown
  readonly rpc?: unknown
  readonly settings?: readonly ExtensionSetting[]
  readonly uri?: string
  readonly url?: string
  readonly version?: string
  readonly views?: unknown
  readonly webViews?: readonly ExtensionWebView[] | null
}

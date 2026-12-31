import * as I18nString from '../I18nString/I18nString.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

export const emptyArray = (): string => I18nString.i18nString(UiStrings.EmptyArray)

export const installation = (): string => {
  return I18nString.i18nString(UiStrings.Installation)
}

export const marketplace = (): string => {
  return I18nString.i18nString(UiStrings.Marketplace)
}

export const categories = (): string => {
  return I18nString.i18nString(UiStrings.Categories)
}

export const copyLink = (): string => {
  return I18nString.i18nString(UiStrings.CopyLink)
}

export const copyUrl = (): string => {
  return I18nString.i18nString(UiStrings.CopyUrl)
}

export const resources = (): string => {
  return I18nString.i18nString(UiStrings.Resources)
}

export const copy = (): string => {
  return I18nString.i18nString(UiStrings.Copy)
}

export const cut = (): string => {
  return I18nString.i18nString(UiStrings.Cut)
}

export const paste = (): string => {
  return I18nString.i18nString(UiStrings.Paste)
}

export const copyExtensionId = (): string => {
  return I18nString.i18nString(UiStrings.CopyExtensionId)
}

export const copyImage = (): string => {
  return I18nString.i18nString(UiStrings.CopyImage)
}

export const copyImageUrl = (): string => {
  return I18nString.i18nString(UiStrings.CopyImageUrl)
}

export const changelog = (): string => {
  return I18nString.i18nString(UiStrings.Changelog)
}

export const loading = (): string => 'Loading…'

export const contents = (): string => {
  return I18nString.i18nString(UiStrings.Contents)
}

export const noExtensionContents = (): string => {
  return I18nString.i18nString(UiStrings.NoExtensionContents)
}

export const unableToLoadExtensionContents = (errorMessage: string): string => {
  return I18nString.i18nString(UiStrings.UnableToLoadExtensionContents, { PH1: errorMessage })
}

export const details = (): string => {
  return I18nString.i18nString(UiStrings.Details)
}

export const description = (): string => {
  return I18nString.i18nString(UiStrings.Description)
}

export const defaultValue = (): string => {
  return I18nString.i18nString(UiStrings.Default)
}

export const disable = (): string => {
  return I18nString.i18nString(UiStrings.Disable)
}

export const disableOptions = (): string => {
  return I18nString.i18nString(UiStrings.DisableOptions)
}

export const disableWorkspace = (): string => {
  return I18nString.i18nString(UiStrings.DisableWorkspace)
}

export const features = (): string => {
  return I18nString.i18nString(UiStrings.Features)
}

export const none = (): string => {
  return I18nString.i18nString(UiStrings.None)
}

export const openFolderInEditor = (): string => {
  return I18nString.i18nString(UiStrings.OpenFolderInEditor)
}

export const openInNewTab = (): string => {
  return I18nString.i18nString(UiStrings.OpenInNewTab)
}

export const label = (): string => {
  return I18nString.i18nString(UiStrings.Label)
}

export const openImageInNewTab = (): string => {
  return I18nString.i18nString(UiStrings.OpenImageInNewTab)
}

export const saveImageAs = (): string => {
  return I18nString.i18nString(UiStrings.SaveImageAs)
}

export const fileMatch = (): string => {
  return I18nString.i18nString(UiStrings.FileMatch)
}

export const schema = (): string => {
  return I18nString.i18nString(UiStrings.Schema)
}

export const status = (): string => {
  return I18nString.i18nString(UiStrings.Status)
}

export const setColorTheme = (): string => {
  return I18nString.i18nString(UiStrings.SetColorTheme)
}

export const enable = (): string => {
  return I18nString.i18nString(UiStrings.Enable)
}

export const enableOptions = (): string => {
  return I18nString.i18nString(UiStrings.EnableOptions)
}

export const enableWorkspace = (): string => {
  return I18nString.i18nString(UiStrings.EnableWorkspace)
}

export const extensionInfoId = (): string => {
  return I18nString.i18nString(UiStrings.ExtensionInfoId)
}

export const extensionNotAvailable = (extensionId: string): string => {
  return I18nString.i18nString(UiStrings.ExtensionNotAvailable, { PH1: extensionId })
}

export const theme = (): string => {
  return I18nString.i18nString(UiStrings.Themes)
}

export const commands = (): string => {
  return I18nString.i18nString(UiStrings.Commands)
}

export const webViews = (): string => {
  return I18nString.i18nString(UiStrings.WebViews)
}

export const activationEvents = (): string => {
  return I18nString.i18nString(UiStrings.ActivationEvents)
}

export const activationEvent = (): string => {
  return I18nString.i18nString(UiStrings.ActivationEvent)
}

export const runtimeStatus = (): string => {
  return I18nString.i18nString(UiStrings.RuntimeStatus)
}

export const dataCollection = (): string => {
  return I18nString.i18nString(UiStrings.DataCollection)
}

export const dataCollectionCollects = (): string => {
  return I18nString.i18nString(UiStrings.DataCollectionCollects)
}

export const dataCollectionNone = (): string => {
  return I18nString.i18nString(UiStrings.DataCollectionNone)
}

export const dataCollectionNotDeclared = (): string => {
  return I18nString.i18nString(UiStrings.DataCollectionNotDeclared)
}

export const dataCollectionUnspecified = (): string => {
  return I18nString.i18nString(UiStrings.DataCollectionUnspecified)
}

export const security = (): string => {
  return I18nString.i18nString(UiStrings.Security)
}

export const securityCodeExecution = (): string => {
  return I18nString.i18nString(UiStrings.SecurityCodeExecution)
}

export const securityNetworkRequests = (): string => {
  return I18nString.i18nString(UiStrings.SecurityNetworkRequests)
}

export const securityNodeJsCodeExecution = (): string => {
  return I18nString.i18nString(UiStrings.SecurityNodeJsCodeExecution)
}

export const memoryUsage = (): string => {
  return I18nString.i18nString(UiStrings.MemoryUsage)
}

export const jsonValidation = (): string => {
  return I18nString.i18nString(UiStrings.JsonValidation)
}

export const programmingLanguages = (): string => {
  return I18nString.i18nString(UiStrings.ProgrammingLanguages)
}

export const settings = (): string => {
  return I18nString.i18nString(UiStrings.Settings)
}

export const id = (): string => {
  return I18nString.i18nString(UiStrings.Id)
}

export const name = (): string => {
  return I18nString.i18nString(UiStrings.Name)
}

export const imageCannotBeLoaded = (): string => {
  return I18nString.i18nString(UiStrings.ImageCannotBeLoaded)
}

export const gitpodImageFailedToLoad = (): string => {
  return I18nString.i18nString(UiStrings.GitpodImageFailedToLoad)
}

export const fileExtensions = (): string => {
  return I18nString.i18nString(UiStrings.FileExtensions)
}

export const grammar = (): string => {
  return I18nString.i18nString(UiStrings.Grammar)
}

export const snippets = (): string => {
  return I18nString.i18nString(UiStrings.Snippets)
}

export const selector = (): string => {
  return I18nString.i18nString(UiStrings.Selector)
}

export const contentSecurityPolicy = (): string => {
  return I18nString.i18nString(UiStrings.ContentSecurityPolicy)
}

export const elements = (): string => {
  return I18nString.i18nString(UiStrings.Elements)
}

export const notImplemented = (): string => {
  return I18nString.i18nString(UiStrings.NotImplemented)
}

export const uninstall = (): string => {
  return I18nString.i18nString(UiStrings.Uninstall)
}

export const unableToLoadExtension = (): string => {
  return I18nString.i18nString(UiStrings.UnableToLoadExtension)
}

export const unableToLoadExtensionWithError = (errorMessage: string): string => {
  return I18nString.i18nString(UiStrings.UnableToLoadExtensionWithError, { PH1: errorMessage })
}

export const scrollToTop = (): string => {
  return I18nString.i18nString(UiStrings.ScrollToTop)
}

export const noReadmeFound = (): string => {
  return I18nString.i18nString(UiStrings.NoReadmeFound)
}

export const emptyCommandsArray = (): string => {
  return I18nString.i18nString(UiStrings.EmptyCommandsArray)
}

export const activationTime = (): string => {
  return I18nString.i18nString(UiStrings.ActivationTime)
}

export const unsupportedFeature = (): string => {
  return I18nString.i18nString(UiStrings.UnsupportedFeature)
}

export const selectedFeatureUnknownOrUnsupported = (): string => {
  return I18nString.i18nString(UiStrings.SelectedFeatureUnknownOrUnsupported)
}

export const identifier = (): string => {
  return I18nString.i18nString(UiStrings.Identifier)
}

export const version = (): string => {
  return I18nString.i18nString(UiStrings.Version)
}

export const created = (): string => {
  return I18nString.i18nString(UiStrings.Created)
}

export const lastUpdated = (): string => {
  return I18nString.i18nString(UiStrings.LastUpdated)
}

export const size = (): string => {
  return I18nString.i18nString(UiStrings.Size)
}

export const published = (): string => {
  return I18nString.i18nString(UiStrings.Published)
}

export const publisher = (): string => {
  return I18nString.i18nString(UiStrings.Publisher)
}

export const lastReleased = (): string => {
  return I18nString.i18nString(UiStrings.LastReleased)
}

export const vsMarketplaceLink = (): string => {
  return I18nString.i18nString(UiStrings.VsMarketplaceLink)
}

export const issues = (): string => {
  return I18nString.i18nString(UiStrings.Issues)
}

export const repository = (): string => {
  return I18nString.i18nString(UiStrings.Repository)
}

export const license = (): string => {
  return I18nString.i18nString(UiStrings.License)
}

export const downloadCount = (): string => {
  return I18nString.i18nString(UiStrings.DownloadCount)
}

export const rating = (): string => {
  return I18nString.i18nString(UiStrings.Rating)
}

export const propertyMustBeOfTypeString = (): string => {
  return I18nString.i18nString(UiStrings.PropertyMustBeOfTypeString)
}

export const stringMustNotBeEmpty = (): string => {
  return I18nString.i18nString(UiStrings.StringMustNotBeEmpty)
}

export const schemaNotFound = (): string => {
  return I18nString.i18nString(UiStrings.SchemaNotFound)
}

export const invalidLink = (): string => {
  return I18nString.i18nString(UiStrings.InvalidLink)
}

export const invalidActivationEventWithSuggestion = (activationEvent: string, suggestion: string): string => {
  return I18nString.i18nString(UiStrings.InvalidActivationEventWithSuggestion, { PH1: activationEvent, PH2: suggestion })
}

export const securityTerminalExecution = (): string => {
  return I18nString.i18nString(UiStrings.SecurityTerminalExecution)
}

export const keymaps = (): string => I18nString.i18nString(UiStrings.Keymaps)

export const mode = (): string => I18nString.i18nString(UiStrings.Mode)

export const key = (): string => I18nString.i18nString(UiStrings.Key)

export const command = (): string => I18nString.i18nString(UiStrings.Command)

export const nextMode = (): string => I18nString.i18nString(UiStrings.NextMode)

export const uptime = (): string => I18nString.i18nString(UiStrings.Uptime)

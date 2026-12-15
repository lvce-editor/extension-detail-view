import type { Extension } from '../Extension/Extension.ts'
export interface HeaderData {
  readonly badge: string
  readonly description: string
  readonly downloadCount: string
  readonly extension: Extension
  readonly extensionId: string
  readonly extensionUri: string
  readonly extensionVersion: string
  readonly hasColorTheme: boolean
  readonly iconSrc: string
  readonly name: string
  readonly rating: string
}

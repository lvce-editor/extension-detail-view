import type { MoreInfoEntry } from '../MoreInfoEntry/MoreInfoEntry.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as ExtensionDetailStrings from '../ExtensionDetailStrings/ExtensionDetailStrings.ts'
import * as SizeLinkId from '../SizeLinkId/SizeLinkId.ts'

export const getSizeEntries = (showSizeLink: boolean, displaySize: string, extensionUri: string): readonly MoreInfoEntry[] => {
  if (!showSizeLink) {
    return []
  }
  return [
    {
      code: undefined,
      id: SizeLinkId.SizeLinkId,
      key: ExtensionDetailStrings.size(),
      odd: undefined,
      onClick: DomEventListenerFunctions.HandleClickSize,
      title: extensionUri,
      value: displaySize,
    },
  ]
}

import * as PlatformType from '../PlatformType/PlatformType.ts'

export const getExtensionUri = (uri: string, platform: number, origin: string): string => {
  if (!uri || platform !== PlatformType.Web) {
    return uri
  }
  return new URL(uri, origin).href
}

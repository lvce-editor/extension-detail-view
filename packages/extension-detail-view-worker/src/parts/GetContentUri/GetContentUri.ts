import { getOpenUri } from '../GetOpenUri/GetOpenUri.ts'

export const getContentUri = (uri: string): string => {
  if (!uri.startsWith('http://') && !uri.startsWith('https://')) {
    return uri
  }
  const openUri = getOpenUri(uri)
  return openUri.startsWith('/') ? `file://${encodeURI(openUri)}` : uri
}

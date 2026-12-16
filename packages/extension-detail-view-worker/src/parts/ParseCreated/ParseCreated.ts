export const parseCreated = (extension: unknown): number | undefined => {
  if (!extension || typeof extension !== 'object') {
    return undefined
  }
  const { created } = extension as { created?: unknown }
  if (typeof created !== 'string' || created === '') {
    return undefined
  }
  const timestamp = Date.parse(created)
  if (!Number.isFinite(timestamp)) {
    return undefined
  }
  return timestamp
}

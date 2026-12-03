export const ensureValidLink = (link: string): string => {
  if (!link || !URL.canParse(link)) {
    return ''
  }
  const parsed = new URL(link)
  if (parsed.protocol !== 'https:') {
    return ''
  }
  return link
}

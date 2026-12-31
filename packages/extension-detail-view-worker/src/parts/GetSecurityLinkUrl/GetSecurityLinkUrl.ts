import { ensureValidLink } from '../EnsureValidLink/EnsureValidLink.ts'

export const getSecurityLinkUrl = (value: string): string => {
  const link = ensureValidLink(value)
  // Content security policy sources like https://*.example.com can be parsed, but don't point to a page.
  if (!link || new URL(link).hostname.includes('*')) {
    return ''
  }
  return link
}

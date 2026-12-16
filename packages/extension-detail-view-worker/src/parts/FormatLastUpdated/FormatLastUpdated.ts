import * as FormatCreated from '../FormatCreated/FormatCreated.ts'

export const formatLastUpdated = (lastUpdated: number | undefined, now: number = Date.now()): string => {
  return FormatCreated.formatCreated(lastUpdated, now)
}

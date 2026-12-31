const SECONDS_PER_MINUTE = 60
const MINUTES_PER_HOUR = 60
const HOURS_PER_DAY = 24

// Formats a duration in milliseconds as the largest two units, for example 45s, 3m 12s, 2h 5m or 1d 3h.
export const formatUptime = (uptime: number): string => {
  const totalSeconds = Math.floor(uptime / 1000)
  const totalMinutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE)
  const totalHours = Math.floor(totalMinutes / MINUTES_PER_HOUR)
  const totalDays = Math.floor(totalHours / HOURS_PER_DAY)
  if (totalMinutes < 1) {
    return `${totalSeconds}s`
  }
  if (totalHours < 1) {
    return `${totalMinutes}m ${totalSeconds % SECONDS_PER_MINUTE}s`
  }
  if (totalDays < 1) {
    return `${totalHours}h ${totalMinutes % MINUTES_PER_HOUR}m`
  }
  return `${totalDays}d ${totalHours % HOURS_PER_DAY}h`
}

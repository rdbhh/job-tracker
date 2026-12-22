const DAY = 24 * 60 * 60 * 1000
export const FOLLOW_UP_AFTER = 7

// MongoDB sends "2026-12-23T00:00:00.000Z". We only need the day.
export const toDay = (value) => (value ? value.slice(0, 10) : '')

export function daysSince(value) {
  const [year, month, day] = toDay(value).split('-').map(Number)
  const now = new Date()
  return Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(year, month - 1, day)) / DAY)
}

export function appliedText(value) {
  const days = daysSince(value)
  if (days < 0) return `Applying in ${-days} ${days === -1 ? 'day' : 'days'}`
  if (days === 0) return 'Applied today'
  if (days === 1) return 'Applied yesterday'
  return `Applied ${days} days ago`
}

// No answer after a week: time to send a short follow-up message.
export const needsFollowUp = (job) =>
  job.status === 'applied' && Boolean(job.appliedOn) && daysSince(job.appliedOn) >= FOLLOW_UP_AFTER

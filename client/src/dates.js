import { locale, t } from './i18n'

const DAY = 24 * 60 * 60 * 1000
export const FOLLOW_UP_AFTER = 7

// MongoDB sends "2026-12-23T00:00:00.000Z". We only need the day.
export const toDay = (value) => (value ? value.slice(0, 10) : '')

// "2026-12-07T00:00:00.000Z" becomes "7 Dec".
export const shortDate = (value) =>
  new Date(value).toLocaleDateString(locale(), { day: 'numeric', month: 'short', timeZone: 'UTC' })

export function daysSince(value) {
  const [year, month, day] = toDay(value).split('-').map(Number)
  const now = new Date()
  return Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(year, month - 1, day)) / DAY)
}

export function appliedText(value) {
  const days = daysSince(value)
  if (days < 0) return t('applyingIn', { n: -days })
  if (days === 0) return t('appliedToday')
  if (days === 1) return t('appliedYesterday')
  return t('appliedAgo', { n: days })
}

// No answer after a week: time to send a short follow-up message.
export const needsFollowUp = (job) =>
  job.status === 'applied' && Boolean(job.appliedOn) && daysSince(job.appliedOn) >= FOLLOW_UP_AFTER

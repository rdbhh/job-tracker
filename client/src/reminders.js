// A phone notification 7 days after you apply, if the job is still in "Applied".
import { Capacitor } from '@capacitor/core'
import { LocalNotifications } from '@capacitor/local-notifications'
import { FOLLOW_UP_AFTER, toDay } from './dates'
import { LANGUAGES, t } from './i18n'

// Android wants a whole number as the id. This turns the job's text id into one, always the same.
function numberFor(id) {
  let hash = 0
  for (const letter of id) hash = (hash * 31 + letter.charCodeAt(0)) | 0
  return Math.abs(hash % 2147483647) || 1
}

// The reminders there should be, worked out from the list of jobs alone.
export function plannedReminders(jobs) {
  return jobs
    .filter((job) => job.status === 'applied' && job.appliedOn)
    .map((job) => {
      const [year, month, day] = toDay(job.appliedOn).split('-').map(Number)
      const at = new Date(year, month - 1, day + FOLLOW_UP_AFTER, 10, 0) // 10:00 on the phone's clock
      return {
        id: numberFor(job._id),
        title: t('reminderTitle'),
        body: t('reminderBody', job),
        // The same words in every language, to recognise a reminder written before a switch.
        anyBody: LANGUAGES.map((l) => t('reminderBody', job, l.id)),
        schedule: { at, allowWhileIdle: true },
        // A few minutes late is fine, so no "exact alarm" permission is needed.
        isExactNotification: false,
        extra: { due: at.toISOString() },
      }
    })
}

async function allowed() {
  let { display } = await LocalNotifications.checkPermissions()
  if (display.startsWith('prompt')) ({ display } = await LocalNotifications.requestPermissions())
  return display === 'granted'
}

// Makes the phone's reminders match the list. If it could not, returns the key of a message.
async function match(jobs) {
  const wanted = plannedReminders(jobs)
  const { notifications: existing } = await LocalNotifications.getPending()
  const sameTime = (a, b) => a.id === b.id && a.extra?.due === b.extra?.due
  const sameWords = (a, b) => a.title === b.title && a.body === b.body
  // A reminder whose time has passed stays as it is, in whatever language: scheduling it
  // again would make it ring at once. One still to come is rewritten at the same time.
  const stays = (item, reminder) =>
    sameTime(item, reminder) && (reminder.schedule.at > new Date() || reminder.anyBody.includes(item.body))

  // Cancel what no longer fits: the job moved on, was deleted, or its date changed.
  const old = existing.filter((item) => !wanted.some((reminder) => stays(item, reminder)))
  if (old.length) await LocalNotifications.cancel({ notifications: old.map(({ id }) => ({ id })) })

  // Schedule what is missing or in another language (same id, so it replaces). A day that has passed is skipped: the card already says it.
  const missing = wanted.filter(
    (reminder) => reminder.schedule.at > new Date() && !existing.some((item) => sameTime(item, reminder) && sameWords(item, reminder)),
  )
  if (!missing.length) return ''
  if (!(await allowed())) return 'notificationsOff'
  await LocalNotifications.schedule({ notifications: missing.map(({ anyBody, ...reminder }) => reminder) })
  return ''
}

// One run at a time, so two quick changes cannot mix.
let last = Promise.resolve('')
export function syncReminders(jobs) {
  if (!Capacitor.isNativePlatform()) return Promise.resolve('') // the browser version has none
  last = last.then(() => match(jobs)).catch(() => 'remindersFailed')
  return last
}

// Every read and save of jobs goes through here. The jobs live on this device, not on a server.
import { Preferences } from '@capacitor/preferences'
import { toDay } from './dates'
import { Problem, t } from './i18n'
import { STAGES } from './stages'

// ---- Storage ----

// Preferences stores text under a name. All the jobs are one JSON list under this name.
const KEY = 'jobs'

async function readJobs() {
  try {
    const { value } = await Preferences.get({ key: KEY })
    return value ? JSON.parse(value) : []
  } catch {
    throw new Problem('readFailed')
  }
}

async function writeJobs(jobs) {
  try {
    await Preferences.set({ key: KEY, value: JSON.stringify(jobs) })
  } catch {
    throw new Problem('saveFailed')
  }
}

// Each change reads the whole list, edits it and writes it back. Two changes at the same time
// could erase each other, so each one waits for the one before it to finish.
let lastChange = Promise.resolve()
function inTurn(change) {
  const result = lastChange.then(change)
  lastChange = result.catch(() => {}) // one failed change must not block the next ones
  return result
}

// ---- Rules ----

const MAX_LENGTH = { company: 80, role: 120, city: 80, link: 500, notes: 2000 }
const FIELDS = [...Object.keys(MAX_LENGTH), 'status', 'appliedOn']

// Keep only the fields a user is allowed to change, so _id and the dates below are safe.
function pickFields(values) {
  return Object.fromEntries(FIELDS.filter((key) => key in values).map((key) => [key, values[key]]))
}

// Today as "2026-12-23", in this device's time zone.
function today() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

// Returns a clean copy of the job, or throws an Error whose .fields says what is wrong where.
function validate(input) {
  const job = { ...input }
  const fields = {}

  for (const [key, max] of Object.entries(MAX_LENGTH)) {
    job[key] = String(job[key] ?? '').trim()
    if (job[key].length > max) fields[key] = t('tooLong', { n: max })
  }
  if (!job.company) fields.company = t('needCompany')
  if (!job.role) fields.role = t('needRole')

  // Only web links. Without this, someone could save "javascript:..." as a link.
  if (job.link && !/^https?:\/\/\S+$/i.test(job.link)) {
    fields.link = t('badLink')
  }

  if (!STAGES.some((stage) => stage.id === job.status)) fields.status = t('badStage')

  // A job in "Applied" always has a date, so we can say when to follow up.
  if (job.status === 'applied' && !job.appliedOn) job.appliedOn = today()
  const date = job.appliedOn ? new Date(job.appliedOn) : null
  if (date && Number.isNaN(date.getTime())) fields.appliedOn = t('badDate')
  else job.appliedOn = date && date.toISOString() // "2026-12-23T00:00:00.000Z", as MongoDB sent it

  if (Object.keys(fields).length > 0) {
    const error = new Problem('checkFields')
    error.fields = fields
    throw error
  }
  return job
}

// The date on a "To apply" job is the day you first saw it. When the job leaves that stage,
// the date is kept as "seenOn", so it is not mistaken for the day you applied.
function moveDates(before, changes) {
  const after = { ...before, ...changes }
  // Did this same edit type a different date? Then that date wins.
  const typed = Boolean(changes.appliedOn) && toDay(changes.appliedOn) !== toDay(before.appliedOn)

  if (before.status === 'to-apply' && after.status !== 'to-apply') {
    after.seenOn = before.appliedOn
    // With no date, validate() writes today on an "Applied" job, so the 7 days start at the move.
    if (!typed) after.appliedOn = null
  }
  // Moved back to "To apply", for example by mistake: the first date returns.
  if (before.status !== 'to-apply' && after.status === 'to-apply' && before.seenOn) {
    if (!typed) after.appliedOn = before.seenOn
    after.seenOn = null
  }
  return after
}

// ---- Backup ----

// Turns the text of a backup file into a clean list of jobs, or throws if anything is wrong.
export function readBackup(text) {
  const wrong = () => new Problem('notBackup')
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw wrong()
  }
  // A Dossier backup is { app, jobs }. A plain list is what the old server sent.
  const list = Array.isArray(data) ? data : data?.app === 'dossier' && data.jobs
  if (!Array.isArray(list)) throw wrong()

  const ids = new Set()
  const isoDate = (value) => (value && !Number.isNaN(Date.parse(value)) ? new Date(value).toISOString() : null)

  return list.map((item) => {
    if (!item || typeof item !== 'object') throw wrong()
    let job
    try {
      job = validate({ status: 'to-apply', ...pickFields(item) })
    } catch {
      throw new Problem('badBackupJob', { company: String(item.company || t('noCompany')) })
    }
    const id = typeof item._id === 'string' && item._id && !ids.has(item._id) ? item._id : crypto.randomUUID()
    ids.add(id)
    const createdAt = isoDate(item.createdAt) || new Date().toISOString()
    return { _id: id, ...job, seenOn: isoDate(item.seenOn), createdAt, updatedAt: isoDate(item.updatedAt) || createdAt }
  })
}

// ---- What the app uses ----

function findIndex(jobs, id) {
  const index = jobs.findIndex((job) => job._id === id)
  if (index === -1) throw new Problem('gone')
  return index
}

// New jobs are always added at the front, so the list is already newest first.
export const getJobs = () => readJobs()

// Loading a backup swaps the whole list. It does not read the old one, so it also works
// when the saved data is damaged.
export const replaceJobs = (jobs) =>
  inTurn(async () => {
    await writeJobs(jobs)
    return jobs
  })

export const createJob = (values) =>
  inTurn(async () => {
    const now = new Date().toISOString()
    const job = {
      _id: crypto.randomUUID(),
      ...validate({ status: 'to-apply', ...pickFields(values) }),
      createdAt: now,
      updatedAt: now,
    }
    await writeJobs([job, ...(await readJobs())])
    return job
  })

export const updateJob = (id, changes) =>
  inTurn(async () => {
    const jobs = await readJobs()
    const index = findIndex(jobs, id)
    const job = validate(moveDates(jobs[index], pickFields(changes)))
    job.updatedAt = new Date().toISOString()
    jobs[index] = job
    await writeJobs(jobs)
    return job
  })

export const deleteJob = (id) =>
  inTurn(async () => {
    const jobs = await readJobs()
    jobs.splice(findIndex(jobs, id), 1)
    await writeJobs(jobs)
    return null
  })

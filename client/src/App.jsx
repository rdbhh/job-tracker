import { App as PhoneApp } from '@capacitor/app'
import { useEffect, useState } from 'react'
import * as api from './api'
import { saveBackup } from './backup'
import Backup from './components/Backup'
import Board from './components/Board'
import Header from './components/Header'
import JobForm from './components/JobForm'
import PhoneBoard from './components/PhoneBoard'
import { needsFollowUp } from './dates'
import { loadLanguage, Problem, setLanguage, t } from './i18n'
import { syncReminders } from './reminders'
import usePhoneLayout from './usePhoneLayout'

export default function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null) // an Error: its message follows the language
  const [lang, setLang] = useState(null) // null until the saved choice has been read
  const [search, setSearch] = useState('')
  const [onlyFollowUp, setOnlyFollowUp] = useState(false)
  const [editing, setEditing] = useState(null) // null: form closed, {}: new job, a job: edit it
  const [tab, setTab] = useState('to-apply') // the folder on screen, on a phone
  const [restore, setRestore] = useState(null) // the jobs of a backup waiting for your yes
  const [loaded, setLoaded] = useState(false) // true once the saved list has been read
  const [reminderNote, setReminderNote] = useState('')
  const phone = usePhoneLayout()

  async function load() {
    setLoading(true)
    setError(null)
    try {
      setJobs(await api.getJobs())
      setLoaded(true)
    } catch (e) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }

  // The language comes first, so nothing is shown or scheduled in the wrong one.
  useEffect(() => {
    loadLanguage().then((saved) => {
      setLang(saved)
      load()
    })
  }, [])

  function changeLanguage(id) {
    setLanguage(id)
    setLang(id)
  }

  // The phone's back button closes the form or the backup question.
  // With neither open, it sends the app to the background.
  useEffect(() => {
    const listener = PhoneApp.addListener('backButton', () => {
      if (editing) setEditing(null)
      else if (restore) setRestore(null)
      else PhoneApp.minimizeApp()
    })
    return () => {
      listener.then((l) => l.remove())
    }
  }, [editing, restore])

  // Every time the list or the language changes, make the phone's reminders match it.
  // Not before it has been read, or an empty screen would cancel them all.
  useEffect(() => {
    if (loaded) syncReminders(jobs).then(setReminderNote)
  }, [jobs, loaded, lang])

  const replace = (saved) => setJobs((list) => list.map((job) => (job._id === saved._id ? saved : job)))

  // Drag and drop: show the move at once, then save it. If saving fails, put the card back.
  async function moveJob(job, status) {
    if (job.status === status) return
    setError(null)
    replace({ ...job, status })
    try {
      replace(await api.updateJob(job._id, { status }))
    } catch (e) {
      replace(job)
      setError(new Problem('notMoved', { company: job.company, why: e }))
    }
  }

  async function saveJob(values) {
    if (editing._id) {
      const saved = await api.updateJob(editing._id, values)
      replace(saved)
      setTab(saved.status)
    } else {
      const created = await api.createJob(values)
      setJobs((list) => [created, ...list])
      setTab(created.status)
    }
    setEditing(null)
  }

  async function removeJob() {
    await api.deleteJob(editing._id)
    setJobs((list) => list.filter((job) => job._id !== editing._id))
    setEditing(null)
  }

  // Backup: save, then load in two steps (read the file, then replace once you say yes).
  async function exportJobs() {
    setError(null)
    try {
      await saveBackup(jobs)
    } catch (e) {
      setError(e)
    }
  }

  async function pickBackup(file) {
    setError(null)
    try {
      setRestore(api.readBackup(await file.text()))
    } catch (e) {
      setError(e)
    }
  }

  async function confirmRestore() {
    setError(null)
    try {
      setJobs(await api.replaceJobs(restore))
      setLoaded(true)
      setRestore(null)
    } catch (e) {
      setError(e)
    }
  }

  const followUps = jobs.filter(needsFollowUp).length
  const filterOn = onlyFollowUp && followUps > 0
  const words = search.trim().toLowerCase()
  const visible = jobs.filter(
    (job) =>
      `${job.company} ${job.role} ${job.city}`.toLowerCase().includes(words) && (!filterOn || needsFollowUp(job)),
  )

  // Under the board on a wide screen, inside the open folder on a phone.
  const backup = (
    <Backup
      count={jobs.length}
      pending={restore}
      onSave={exportJobs}
      onPick={pickBackup}
      onConfirm={confirmRestore}
      onCancel={() => setRestore(null)}
    />
  )

  if (!lang) return null

  return (
    <div className={`flex min-h-dvh flex-col${phone ? ' folders' : ''}`}>
      <Header
        lang={lang}
        onLang={changeLanguage}
        jobs={jobs}
        followUps={followUps}
        filterOn={filterOn}
        onToggleFilter={() => {
          setOnlyFollowUp(!filterOn)
          if (!filterOn) setTab('applied') // every follow-up is in "Applied"
        }}
        search={search}
        onSearch={setSearch}
        onAdd={() => setEditing({})}
        phone={phone}
      />

      {reminderNote && (
        <p role="status" className="px-5 pb-4 text-flag md:px-8">
          {t(reminderNote)}
        </p>
      )}

      {error && (
        <div role="alert" className="note mx-5 mb-4 flex flex-wrap items-center gap-3 rounded-md border border-flag bg-white px-4 py-3 md:mx-8">
          <p className="me-auto">{error.message}</p>
          <button className="btn btn-line" onClick={load}>
            {t('reload')}
          </button>
        </div>
      )}

      {loading ? (
        <p className="px-5 md:px-8">{t('loading')}</p>
      ) : (
        <>
          {jobs.length > 0 && visible.length === 0 && (
            <p className="px-5 pb-4 md:px-8" role="status">
              {t('noMatch', { search })}
            </p>
          )}
          {phone ? (
            <PhoneBoard
              jobs={visible}
              filtered={Boolean(words) || filterOn}
              tab={tab}
              onTab={setTab}
              onMove={moveJob}
              onOpen={setEditing}
            >
              {backup}
            </PhoneBoard>
          ) : (
            <>
              <Board jobs={visible} filtered={Boolean(words) || filterOn} onMove={moveJob} onOpen={setEditing} />
              {backup}
            </>
          )}
        </>
      )}

      {phone && (
        <div className="add sticky bottom-0 z-10">
          <button className="btn btn-dark w-full" onClick={() => setEditing({})}>
            {t('addJob')}
          </button>
        </div>
      )}

      {editing && (
        <JobForm job={editing} phone={phone} onSave={saveJob} onDelete={removeJob} onClose={() => setEditing(null)} />
      )}
    </div>
  )
}

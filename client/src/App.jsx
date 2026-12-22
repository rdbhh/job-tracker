import { useEffect, useState } from 'react'
import * as api from './api'
import Board from './components/Board'
import Header from './components/Header'
import JobForm from './components/JobForm'
import { needsFollowUp } from './dates'

export default function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [onlyFollowUp, setOnlyFollowUp] = useState(false)
  const [editing, setEditing] = useState(null) // null: form closed, {}: new job, a job: edit it

  async function load() {
    setLoading(true)
    setError('')
    try {
      setJobs(await api.getJobs())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const replace = (saved) => setJobs((list) => list.map((job) => (job._id === saved._id ? saved : job)))

  // Drag and drop: show the move at once, then save it. If saving fails, put the card back.
  async function moveJob(job, status) {
    if (job.status === status) return
    setError('')
    replace({ ...job, status })
    try {
      replace(await api.updateJob(job._id, { status }))
    } catch (e) {
      replace(job)
      setError(`${job.company} was not moved. ${e.message}`)
    }
  }

  async function saveJob(values) {
    if (editing._id) {
      replace(await api.updateJob(editing._id, values))
    } else {
      const created = await api.createJob(values)
      setJobs((list) => [created, ...list])
    }
    setEditing(null)
  }

  async function removeJob() {
    await api.deleteJob(editing._id)
    setJobs((list) => list.filter((job) => job._id !== editing._id))
    setEditing(null)
  }

  const followUps = jobs.filter(needsFollowUp).length
  const filterOn = onlyFollowUp && followUps > 0
  const words = search.trim().toLowerCase()
  const visible = jobs.filter(
    (job) =>
      `${job.company} ${job.role} ${job.city}`.toLowerCase().includes(words) && (!filterOn || needsFollowUp(job)),
  )

  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        jobs={jobs}
        followUps={followUps}
        filterOn={filterOn}
        onToggleFilter={() => setOnlyFollowUp(!filterOn)}
        search={search}
        onSearch={setSearch}
        onAdd={() => setEditing({})}
      />

      {error && (
        <div role="alert" className="mx-5 mb-4 flex flex-wrap items-center gap-3 rounded-md border border-flag bg-white px-4 py-3 md:mx-8">
          <p className="mr-auto">{error}</p>
          <button className="btn btn-line" onClick={load}>
            Reload jobs
          </button>
        </div>
      )}

      {loading ? (
        <p className="px-5 md:px-8">Loading your jobs…</p>
      ) : (
        <>
          {jobs.length > 0 && visible.length === 0 && (
            <p className="px-5 pb-4 md:px-8" role="status">
              No job matches “{search}”.
            </p>
          )}
          <Board jobs={visible} filtered={Boolean(words) || filterOn} onMove={moveJob} onOpen={setEditing} />
        </>
      )}

      {editing && <JobForm job={editing} onSave={saveJob} onDelete={removeJob} onClose={() => setEditing(null)} />}
    </div>
  )
}

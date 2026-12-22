import Job from '../models/Job.js'

const FIELDS = ['company', 'role', 'city', 'link', 'status', 'appliedOn', 'notes']

// Keep only the fields a user is allowed to change.
function pickFields(body = {}) {
  return Object.fromEntries(FIELDS.filter((key) => key in body).map((key) => [key, body[key]]))
}

// Today as "2026-12-23", in this computer's time zone.
function today() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

// Rule: a job in "Applied" always has a date, so we can say when to follow up.
function setAppliedDate(job) {
  if (job.status === 'applied' && !job.appliedOn) job.appliedOn = today()
}

// GET /api/jobs
export async function listJobs(req, res) {
  const jobs = await Job.find().sort({ createdAt: -1 })
  res.json(jobs)
}

// POST /api/jobs
export async function createJob(req, res) {
  const job = new Job(pickFields(req.body))
  setAppliedDate(job)
  await job.save()
  res.status(201).json(job)
}

// PATCH /api/jobs/:id  (used by the edit form and by drag and drop)
export async function updateJob(req, res) {
  const job = await Job.findById(req.params.id)
  if (!job) return res.status(404).json({ message: 'This job no longer exists' })

  job.set(pickFields(req.body))
  setAppliedDate(job)
  await job.save()
  res.json(job)
}

// DELETE /api/jobs/:id
export async function deleteJob(req, res) {
  const job = await Job.findByIdAndDelete(req.params.id)
  if (!job) return res.status(404).json({ message: 'This job no longer exists' })
  res.status(204).end()
}

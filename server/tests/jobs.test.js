// Runs the real API against a separate database, so your own jobs are safe.
import assert from 'node:assert/strict'
import { after, before, beforeEach, test } from 'node:test'
import mongoose from 'mongoose'
import app from '../app.js'
import { connectDB } from '../config/db.js'
import Job from '../models/Job.js'

let server
let url

before(async () => {
  await connectDB(process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/dossier_test')
  await new Promise((resolve) => (server = app.listen(0, '127.0.0.1', resolve)))
  url = `http://127.0.0.1:${server.address().port}/api/jobs`
})
beforeEach(() => Job.deleteMany())
after(async () => {
  await Job.deleteMany()
  await mongoose.disconnect()
  server.close()
})

const send = (method, path = '', body) =>
  fetch(url + path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

test('creates a job and lists it', async () => {
  const res = await send('POST', '', { company: 'Acme', role: 'Developer' })
  assert.equal(res.status, 201)
  const list = await (await fetch(url)).json()
  assert.equal(list.length, 1)
  assert.equal(list[0].status, 'to-apply')
})

test('refuses a job with no company', async () => {
  const res = await send('POST', '', { role: 'Developer' })
  assert.equal(res.status, 422)
  assert.equal((await res.json()).errors.company, 'Enter the company name')
})

test('refuses links that are not web links, and unknown stages', async () => {
  const res = await send('POST', '', { company: 'A', role: 'B', link: 'javascript:alert(1)', status: 'hired' })
  assert.equal(res.status, 422)
  assert.deepEqual(Object.keys((await res.json()).errors).sort(), ['link', 'status'])
})

test('moving a job to Applied fills in the date, and keeps one already there', async () => {
  const job = await (await send('POST', '', { company: 'A', role: 'B' })).json()
  assert.equal(job.appliedOn, null)
  const moved = await (await send('PATCH', `/${job._id}`, { status: 'applied' })).json()
  assert.ok(moved.appliedOn)

  await send('PATCH', `/${job._id}`, { appliedOn: '2026-12-01', status: 'interview' })
  const back = await (await send('PATCH', `/${job._id}`, { status: 'applied' })).json()
  assert.equal(back.appliedOn.slice(0, 10), '2026-12-01')
})

test('deletes a job, then answers 404 for it', async () => {
  const job = await (await send('POST', '', { company: 'A', role: 'B' })).json()
  assert.equal((await send('DELETE', `/${job._id}`)).status, 204)
  assert.equal((await send('PATCH', `/${job._id}`, { status: 'offer' })).status, 404)
})

test('answers 400 for an id that is not valid', async () => {
  assert.equal((await send('DELETE', '/nope')).status, 400)
})

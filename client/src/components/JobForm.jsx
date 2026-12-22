import { useEffect, useRef, useState } from 'react'
import { toDay } from '../dates'
import { STAGES } from '../stages'

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-flag">{error}</span>}
    </label>
  )
}

export default function JobForm({ job, onSave, onDelete, onClose }) {
  const isNew = !job._id
  const dialog = useRef(null)
  const [values, setValues] = useState({
    company: job.company || '',
    role: job.role || '',
    city: job.city || '',
    link: job.link || '',
    status: job.status || 'to-apply',
    appliedOn: toDay(job.appliedOn),
    notes: job.notes || '',
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirming, setConfirming] = useState(false)

  // showModal() gives us the dark background, the Escape key and the keyboard focus for free.
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  const input = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    'aria-invalid': Boolean(errors[name]),
    className: 'field',
  })

  // Runs a save or a delete. If the server refuses, show why and keep the form open.
  async function run(action) {
    setBusy(true)
    setErrors({})
    setMessage('')
    try {
      await action()
    } catch (e) {
      setErrors(e.fields || {})
      setMessage(e.message)
      setBusy(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    run(() => onSave({ ...values, appliedOn: values.appliedOn || null }))
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="form-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(36rem,calc(100vw-2rem))] rounded-lg bg-[#f4f7f8] p-5 text-ink sm:p-7"
    >
      <form onSubmit={handleSubmit} noValidate>
        <h2 id="form-title" className="mb-5 font-display text-2xl font-bold">
          {isNew ? 'Add a job' : 'Edit job'}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company" error={errors.company}>
            <input {...input('company')} autoFocus maxLength={80} />
          </Field>
          <Field label="Job title" error={errors.role}>
            <input {...input('role')} maxLength={120} />
          </Field>
          <Field label="City" error={errors.city}>
            <input {...input('city')} maxLength={80} />
          </Field>
          <Field label="Stage" error={errors.status}>
            <select {...input('status')}>
              {STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Applied on" error={errors.appliedOn}>
            <input {...input('appliedOn')} type="date" />
          </Field>
          <Field label="Link to the job" error={errors.link}>
            <input {...input('link')} type="url" placeholder="https://" maxLength={500} />
          </Field>
          <Field label="Notes" error={errors.notes} className="sm:col-span-2">
            <textarea {...input('notes')} rows={4} maxLength={2000} className="field h-auto py-2" />
          </Field>
        </div>

        {job.link && (
          <a href={job.link} target="_blank" rel="noreferrer" className="mt-3 inline-block font-medium underline underline-offset-4">
            Open the job page
          </a>
        )}
        {message && (
          <p role="alert" className="mt-4 text-flag">
            {message}
          </p>
        )}

        {confirming ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="mr-auto">Delete this job for good?</p>
            <button type="button" className="btn btn-line" onClick={() => setConfirming(false)}>
              Keep it
            </button>
            <button type="button" className="btn bg-flag text-white" disabled={busy} onClick={() => run(onDelete)}>
              Delete job
            </button>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!isNew && (
              <button type="button" className="btn mr-auto px-0 text-flag underline underline-offset-4" onClick={() => setConfirming(true)}>
                Delete job
              </button>
            )}
            <button type="button" className="btn btn-line ml-auto" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-dark" disabled={busy}>
              {isNew ? 'Add job' : 'Save changes'}
            </button>
          </div>
        )}
      </form>
    </dialog>
  )
}

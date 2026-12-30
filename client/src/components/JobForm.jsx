import { useEffect, useRef, useState } from 'react'
import { toDay } from '../dates'
import { t } from '../i18n'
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

export default function JobForm({ job, phone, onSave, onDelete, onClose }) {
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
  // What the form opened with. It is set once and never updated.
  const [opened] = useState(values)
  // True when at least one field is different, so there is something to save.
  const changed = Object.keys(opened).some((name) => values[name] !== opened[name])
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirming, setConfirming] = useState(false)
  // Quick add: a new job shows three fields. An old job with details opens them.
  const [more, setMore] = useState(Boolean(job.city || job.appliedOn || job.link || job.notes))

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
    // Text you type reads in its own direction. An empty field follows the app's.
    dir: values[name] && ['company', 'role', 'city', 'notes'].includes(name) ? 'auto' : undefined,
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
      // Never leave an error hidden under "More details".
      if (['city', 'appliedOn', 'link', 'notes'].some((name) => e.fields?.[name])) setMore(true)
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
      // On a phone the form fills the screen.
      className={`form bg-[#f4f7f8] p-5 text-ink sm:p-7 ${
        phone ? 'm-0 h-dvh max-h-none w-full max-w-none' : 'm-auto w-[min(36rem,calc(100vw-2rem))] rounded-lg'
      }`}
    >
      <form onSubmit={handleSubmit} noValidate>
        <h2 id="form-title" className="mb-5 font-display text-2xl font-bold">
          {isNew ? t('addTitle') : t('editTitle')}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t('company')} error={errors.company}>
            <input {...input('company')} autoFocus={isNew} maxLength={80} />
          </Field>
          <Field label={t('role')} error={errors.role}>
            <input {...input('role')} maxLength={120} />
          </Field>
          <Field label={t('stage')} error={errors.status}>
            <select {...input('status')}>
              {STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.name}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <button type="button" className="btn mt-3 px-0 underline underline-offset-4" aria-expanded={more} onClick={() => setMore(!more)}>
          {more ? t('fewerDetails') : t('moreDetails')}
        </button>

        {more && (
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <Field label={t('city')} error={errors.city}>
              <input {...input('city')} maxLength={80} />
            </Field>
            <Field label={t('appliedOn')} error={errors.appliedOn}>
              <input {...input('appliedOn')} type="date" />
            </Field>
            <Field label={t('link')} error={errors.link} className="sm:col-span-2">
              <input {...input('link')} type="url" dir="ltr" placeholder="https://" maxLength={500} />
            </Field>
            <Field label={t('notes')} error={errors.notes} className="sm:col-span-2">
              <textarea {...input('notes')} rows={4} maxLength={2000} className="field h-auto py-2" />
            </Field>
          </div>
        )}

        {more && job.link && (
          <a href={job.link} target="_blank" rel="noreferrer" className="mt-3 inline-block font-medium underline underline-offset-4">
            {t('openLink')}
          </a>
        )}
        {message && (
          <p role="alert" className="mt-4 text-flag">
            {message}
          </p>
        )}

        {confirming ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="me-auto">{t('confirmDelete')}</p>
            <button type="button" className="btn btn-line" onClick={() => setConfirming(false)}>
              {t('keepIt')}
            </button>
            <button type="button" className="btn bg-flag text-white" disabled={busy} onClick={() => run(onDelete)}>
              {t('deleteJob')}
            </button>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!isNew && (
              <button type="button" className="btn me-auto px-0 text-flag underline underline-offset-4" onClick={() => setConfirming(true)}>
                {t('deleteJob')}
              </button>
            )}
            <button type="button" className="btn btn-line ms-auto" onClick={onClose}>
              {t('cancel')}
            </button>
            <button className={`btn btn-dark${changed ? ' changed' : ''}`} disabled={busy}>
              {isNew ? t('saveNew') : t('saveChanges')}
            </button>
          </div>
        )}
      </form>
    </dialog>
  )
}

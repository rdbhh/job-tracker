import { useRef } from 'react'
import { t } from '../i18n'

// "Save backup" and "Load backup". Loading asks first, because it replaces the whole list.
export default function Backup({ count, pending, onSave, onPick, onConfirm, onCancel }) {
  const input = useRef(null)

  function handleFile(e) {
    const file = e.target.files[0]
    e.target.value = '' // so picking the same file again still works
    if (file) onPick(file)
  }

  return (
    <footer className="bk px-5 pb-6 pt-2 md:px-8">
      {pending ? (
        <div className="ask flex flex-wrap items-center gap-3 rounded-md border border-rule bg-white p-4" role="alert">
          <p className="me-auto">{t('replaceQuestion', { here: t('jobCount', { n: count }), there: t('jobCount', { n: pending.length }) })}</p>
          <button type="button" className="btn btn-line" onClick={onCancel}>
            {t('keepMine')}
          </button>
          <button type="button" className="btn btn-dark" onClick={onConfirm}>
            {t('replace')}
          </button>
        </div>
      ) : (
        <div className="bk-row flex flex-wrap gap-3">
          <button type="button" className="btn btn-line disabled:cursor-default" onClick={onSave} disabled={count === 0}>
            {t('saveBackup')}
          </button>
          <button type="button" className="btn btn-line" onClick={() => input.current.click()}>
            {t('loadBackup')}
          </button>
          <input ref={input} type="file" className="hidden" onChange={handleFile} data-testid="backup-file" />
        </div>
      )}
    </footer>
  )
}

import { LANGUAGES, t } from '../i18n'

function summary(jobs) {
  if (jobs.length === 0) return t('summaryEmpty')
  const count = (status) => jobs.filter((job) => job.status === status).length
  const parts = [t('waiting', { n: count('applied') })]
  if (count('interview')) parts.push(t('interviews', { n: count('interview') }))
  if (count('offer')) parts.push(t('offers', { n: count('offer') }))
  return `${parts.join(t('listComma'))}.`
}

// EN | FR | ع, in that order in every language.
function LanguageSwitch({ lang, onLang }) {
  return (
    <div role="group" aria-label={t('language')} dir="ltr" className="lang">
      {LANGUAGES.map((l) => (
        <button key={l.id} type="button" lang={l.id} aria-label={l.name} aria-pressed={l.id === lang} onClick={() => onLang(l.id)}>
          {l.short}
        </button>
      ))}
    </div>
  )
}

export default function Header({ lang, onLang, jobs, followUps, filterOn, onToggleFilter, search, onSearch, onAdd, phone }) {
  // On a phone, "Add a job" sits at the bottom of the screen instead (see App.jsx).
  if (phone) {
    return (
      <header className="hd">
        <div className="brand">
          <h1>Dossier</h1>
          <LanguageSwitch lang={lang} onLang={onLang} />
          {followUps > 0 && (
            <button onClick={onToggleFilter} aria-pressed={filterOn} className="btn fol">
              {filterOn ? t('showAll') : t('toFollowUp', { n: followUps })}
            </button>
          )}
        </div>
        <p className="sum">{summary(jobs)}</p>
        <div className="find">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            aria-label={t('searchLabel')}
            placeholder={t('searchHint')}
            dir={search ? 'auto' : undefined}
            className="field"
          />
        </div>
      </header>
    )
  }

  return (
    <header className="flex flex-wrap items-end gap-x-6 gap-y-4 px-5 pb-6 pt-7 md:px-8">
      <div className="me-auto">
        <div className="flex items-center gap-4">
          <h1 className="font-display text-4xl font-extrabold tracking-tight">Dossier</h1>
          <LanguageSwitch lang={lang} onLang={onLang} />
        </div>
        <p className="mt-1 text-soft">{summary(jobs)}</p>
      </div>

      {followUps > 0 && (
        <button
          onClick={onToggleFilter}
          aria-pressed={filterOn}
          className={`btn border ${filterOn ? 'border-flag bg-flag text-white' : 'border-flag bg-white text-flag'}`}
        >
          {filterOn ? t('showAll') : t('toFollowUp', { n: followUps })}
        </button>
      )}
      <input
        type="search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        aria-label={t('searchLabel')}
        placeholder={t('searchHint')}
            dir={search ? 'auto' : undefined}
        className="field sm:w-60"
      />
      <button className="btn btn-dark w-full sm:w-auto" onClick={onAdd}>
        {t('addJob')}
      </button>
    </header>
  )
}

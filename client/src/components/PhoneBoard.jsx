import { t } from '../i18n'
import { STAGES } from '../stages'
import { PaperFace, Paperclip } from './JobCard'

// The phone version of the board: one folder on screen, picked with the tabs down the right side.
export default function PhoneBoard({ jobs, filtered, tab, onTab, onMove, onOpen, children }) {
  const stage = STAGES.find((s) => s.id === tab)
  const here = jobs.filter((job) => job.status === tab)

  return (
    <main className="sp">
      {/* First in the page so the keyboard reaches the tabs first. CSS puts them on the right. */}
      <nav aria-label={t('stages')} className="tabs">
        {STAGES.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === tab} onClick={() => onTab(s.id)} style={s.side}>
            <span className="tabular-nums">
              {s.name} {jobs.filter((job) => job.status === s.id).length}
            </span>
          </button>
        ))}
      </nav>

      <div className="bd" style={stage.side}>
        <section aria-label={stage.name}>
          {here.length === 0 ? (
            <p className="empty leading-snug">
              {filtered ? t('emptySearch') : stage.id === 'applied' ? t('emptyAppliedPhone') : stage.empty}
            </p>
          ) : (
            <ul>
              {here.map((job) => (
                <li key={job._id} className="job">
                  <Paperclip />
                  <button type="button" onClick={() => onOpen(job)} className="block w-full select-none text-start">
                    <PaperFace job={job} />
                  </button>
                  <div className="mv">
                    <select
                      aria-label={t('moveLabel', { company: job.company })}
                      value=""
                      onChange={(e) => onMove(job, e.target.value)}
                      className="field"
                    >
                      <option value="" disabled>
                        {t('moveTo')}
                      </option>
                      {STAGES.filter((s) => s.id !== job.status).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
        {children}
      </div>
    </main>
  )
}

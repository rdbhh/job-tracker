import { useDraggable } from '@dnd-kit/core'
import { appliedText, needsFollowUp, shortDate } from '../dates'
import { t } from '../i18n'

// What a card looks like. Used on the board, and for the copy that follows the mouse.
export function CardFace({ job, lifted = false }) {
  return (
    <div className={`rounded-sm bg-white p-3 text-start ${lifted ? 'rotate-2 cursor-grabbing shadow-xl' : 'shadow-[0_1px_0_rgb(28_43_57/0.25)]'}`}>
      <p className="font-semibold leading-snug break-words">
        <bdi>{job.company}</bdi>
      </p>
      <p className="leading-snug break-words text-soft">
        <bdi>{job.role}</bdi>
      </p>
      {(job.city || job.appliedOn || job.seenOn) && (
        <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-soft">
          {job.city && (
            <span>
              <bdi>{job.city}</bdi>
            </span>
          )}
          {job.appliedOn && <span>{appliedText(job.appliedOn)}</span>}
          {job.seenOn && <span>{t('firstSeen', { date: shortDate(job.seenOn) })}</span>}
        </p>
      )}
      {needsFollowUp(job) && <p className="mt-2 text-sm font-semibold text-flag">{t('followUp')}</p>}
    </div>
  )
}

// The phone's card: a paper sheet with ruled lines. Same facts as CardFace.
export function PaperFace({ job }) {
  return (
    <>
      <p className="co break-words">
        <bdi>{job.company}</bdi>
      </p>
      <p className="role leading-snug break-words">
        <bdi>{job.role}</bdi>
      </p>
      {(job.city || job.appliedOn || job.seenOn) && (
        <span className="meta">
          {job.city && (
            <span className="break-words">
              <bdi>{job.city}</bdi>
            </span>
          )}
          {job.appliedOn && <span>{appliedText(job.appliedOn)}</span>}
          {job.seenOn && <span>{t('firstSeen', { date: shortDate(job.seenOn) })}</span>}
        </span>
      )}
      {needsFollowUp(job) && <span className="fu">{t('followUp')}</span>}
    </>
  )
}

export function Paperclip() {
  return (
    <svg className="clip" viewBox="0 0 18 44" aria-hidden="true">
      <path d="M13 12v20a4.5 4.5 0 0 1-9 0V8a6 6 0 0 1 12 0v25" />
    </svg>
  )
}

export default function JobCard({ job, onOpen }) {
  const { setNodeRef, listeners, isDragging } = useDraggable({ id: job._id, data: { job } })

  return (
    <li ref={setNodeRef} {...listeners} className={isDragging ? 'opacity-40' : ''}>
      {/* A real button, so the keyboard can open the card and change its stage in the form. */}
      <button type="button" onClick={() => onOpen(job)} className="block w-full cursor-grab rounded-sm select-none">
        <CardFace job={job} />
      </button>
    </li>
  )
}

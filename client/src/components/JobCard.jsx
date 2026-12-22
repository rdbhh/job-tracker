import { useDraggable } from '@dnd-kit/core'
import { appliedText, needsFollowUp } from '../dates'

// What a card looks like. Used on the board, and for the copy that follows the mouse.
export function CardFace({ job, lifted = false }) {
  return (
    <div className={`rounded-sm bg-white p-3 text-left ${lifted ? 'rotate-2 cursor-grabbing shadow-xl' : 'shadow-[0_1px_0_rgb(28_43_57/0.25)]'}`}>
      <p className="font-semibold leading-snug break-words">{job.company}</p>
      <p className="leading-snug break-words text-soft">{job.role}</p>
      {(job.city || job.appliedOn) && (
        <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-soft">
          {job.city && <span>{job.city}</span>}
          {job.appliedOn && <span>{appliedText(job.appliedOn)}</span>}
        </p>
      )}
      {needsFollowUp(job) && <p className="mt-2 text-sm font-semibold text-flag">Send a follow-up</p>}
    </div>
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

import { useDroppable } from '@dnd-kit/core'
import { t } from '../i18n'
import JobCard from './JobCard'

export default function Folder({ stage, jobs, filtered, onOpen }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id })

  return (
    <section ref={setNodeRef} aria-labelledby={`stage-${stage.id}`} className="flex w-[78vw] shrink-0 flex-col sm:w-64 xl:w-auto xl:min-w-0 xl:flex-1">
      <div
        className="flex h-10 w-[52%] items-center justify-between rounded-t-lg px-3"
        style={{ backgroundColor: stage.color, marginInlineStart: stage.tab }}
      >
        <h2 id={`stage-${stage.id}`} className="font-display text-lg font-bold">
          {stage.name}
        </h2>
        <span className="tabular-nums">{jobs.length}</span>
      </div>

      <div
        className={`grow rounded-lg p-2.5 ${isOver ? 'outline-3 outline-ink' : ''}`}
        style={{
          backgroundColor: stage.color,
          borderStartStartRadius: stage.tab === '0%' ? 0 : undefined,
          borderStartEndRadius: stage.tab === '48%' ? 0 : undefined,
        }}
      >
        {jobs.length === 0 ? (
          <p className="px-1 py-2 text-[15px] leading-snug">{filtered ? t('emptySearch') : stage.empty}</p>
        ) : (
          <ul className="space-y-2.5">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} onOpen={onOpen} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

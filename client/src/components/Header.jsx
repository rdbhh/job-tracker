const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

function summary(jobs) {
  if (jobs.length === 0) return 'Add the first job you want to apply to.'
  const count = (status) => jobs.filter((job) => job.status === status).length
  const parts = [`${plural(count('applied'), 'application', 'applications')} waiting for an answer`]
  if (count('interview')) parts.push(plural(count('interview'), 'interview', 'interviews'))
  if (count('offer')) parts.push(plural(count('offer'), 'offer', 'offers'))
  return `${parts.join(', ')}.`
}

export default function Header({ jobs, followUps, filterOn, onToggleFilter, search, onSearch, onAdd }) {
  return (
    <header className="flex flex-wrap items-end gap-x-6 gap-y-4 px-5 pb-6 pt-7 md:px-8">
      <div className="mr-auto">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">Dossier</h1>
        <p className="mt-1 text-soft">{summary(jobs)}</p>
      </div>

      {followUps > 0 && (
        <button
          onClick={onToggleFilter}
          aria-pressed={filterOn}
          className={`btn border ${filterOn ? 'border-flag bg-flag text-white' : 'border-flag bg-white text-flag'}`}
        >
          {filterOn ? 'Show all jobs' : `${followUps} to follow up`}
        </button>
      )}
      <input
        type="search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Search jobs"
        placeholder="Company, job or city"
        className="field sm:w-60"
      />
      <button className="btn btn-dark w-full sm:w-auto" onClick={onAdd}>
        Add a job
      </button>
    </header>
  )
}

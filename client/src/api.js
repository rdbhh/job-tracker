// Every call to the server goes through here, so errors are handled in one place.
async function request(path, method = 'GET', body) {
  let res
  try {
    res = await fetch(`/api/jobs${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Could not reach the server. Check that it is running.')
  }
  if (res.status === 204) return null

  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const error = new Error(data?.message || 'Could not reach the server. Check that it is running.')
    error.fields = data?.errors || {}
    throw error
  }
  return data
}

export const getJobs = () => request('')
export const createJob = (job) => request('', 'POST', job)
export const updateJob = (id, changes) => request(`/${id}`, 'PATCH', changes)
export const deleteJob = (id) => request(`/${id}`, 'DELETE')

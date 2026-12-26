// An illustrative, deterministic model. It makes no external requests.
// Logical job IDs stay stable across redelivery and retries.
export function trace(mode) {
  const providers = ['A', 'B', 'C', 'D']
  const jobs = providers.slice()
  if (mode === 'duplicate') jobs.splice(2, 0, 'B')
  const results = new Set()
  const steps = []
  for (const id of jobs) {
    if (results.has(id)) {
      steps.push([id, 'duplicate'])
      continue
    }
    if (mode === 'timeout' && id === 'C') {
      steps.push([id, 'unavailable'])
      continue
    }
    results.add(id)
    steps.push([id, 'recorded'])
  }
  return {
    results: results.size,
    total: providers.length,
    deliveries: steps.length,
    steps,
    status: results.size === providers.length ? 'Complete' : 'Partial',
    message: {
      standard: 'Four provider jobs returned four distinct results.',
      duplicate: 'A repeat delivery for B finds its job key. No result is counted twice.',
      timeout: 'C is unavailable after retries. The other three results still reach the report.',
    }[mode],
  }
}

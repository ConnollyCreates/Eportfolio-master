import test from 'node:test'
import assert from 'node:assert/strict'
import { trace } from '../src/components/model.js'

test('one result per provider under normal conditions', () => {
  const scan = trace('standard')
  assert.equal(scan.status, 'Complete')
  assert.equal(scan.total, 4)
  assert.equal(scan.results, scan.total)
  assert.equal(scan.deliveries, 4)
  assert.deepEqual(
    scan.steps.map(([id]) => id),
    ['A', 'B', 'C', 'D'],
  )
})

test('redelivery increases deliveries without adding a report entry', () => {
  const repeat = trace('duplicate')
  assert.equal(repeat.deliveries, 5)
  assert.equal(repeat.results, 4)
  assert.equal(repeat.status, 'Complete')
  assert.deepEqual(
    repeat.steps.filter(([id]) => id === 'B'),
    [
      ['B', 'recorded'],
      ['B', 'duplicate'],
    ],
  )
})

test('an unavailable provider does not erase the other results', () => {
  const outage = trace('timeout')
  assert.equal(outage.status, 'Partial')
  assert.equal(outage.results, 3)
  assert.equal(outage.total, 4)
  assert.equal(outage.deliveries, 4)
  assert.deepEqual(outage.steps[2], ['C', 'unavailable'])
  assert.deepEqual(outage.steps[3], ['D', 'recorded'])
  assert.equal(trace('standard').results, 4)
})

import { describe, expect, it } from 'vitest'
import { applyStateDelta, type SharedState } from './index'

describe('collaborative state', () => {
  const state: SharedState<{ status: string }> = {
    revision: 3,
    value: { status: 'draft' },
    updatedBy: 'user',
  }

  it('applies an agent delta and increments the revision', () => {
    expect(
      applyStateDelta(state, {
        type: 'STATE_DELTA',
        runId: 'r1',
        path: 'status',
        value: { status: 'review' },
      }),
    ).toEqual({ revision: 4, value: { status: 'review' }, updatedBy: 'agent' })
  })

  it('ignores lifecycle events without changing object identity', () => {
    expect(
      applyStateDelta(state, {
        type: 'RUN_STARTED',
        runId: 'r1',
        agent: 'designer',
      }),
    ).toBe(state)
  })
})

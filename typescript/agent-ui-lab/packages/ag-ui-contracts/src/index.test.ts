import { describe, expect, it } from 'vitest'
import { isTerminalEvent, type AgentEvent } from './index'

describe('AG-UI contracts', () => {
  it('only treats RUN_FINISHED as terminal', () => {
    const events: AgentEvent[] = [
      { type: 'RUN_STARTED', runId: 'run-1', agent: 'reviewer' },
      { type: 'TOOL_CALL', runId: 'run-1', tool: 'inspect', input: {} },
      { type: 'STATE_DELTA', runId: 'run-1', path: 'finding', value: 'risk' },
      {
        type: 'APPROVAL_REQUESTED',
        runId: 'run-1',
        action: 'publish',
        payload: {},
      },
      { type: 'RUN_FINISHED', runId: 'run-1', outcome: 'success' },
    ]
    expect(events.map(isTerminalEvent)).toEqual([
      false,
      false,
      false,
      false,
      true,
    ])
  })

  it('preserves correlation identifiers across event variants', () => {
    const event: AgentEvent = {
      type: 'APPROVAL_REQUESTED',
      runId: 'run-42',
      action: 'credit',
      payload: { amount: 840 },
    }
    expect(event.runId).toBe('run-42')
    expect(event.payload).toEqual({ amount: 840 })
  })
})

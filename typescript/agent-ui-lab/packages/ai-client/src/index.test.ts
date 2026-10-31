import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useAgentRun } from './index'

describe('agent client state', () => {
  it('tracks active and terminal runs and can reset them', () => {
    const { result } = renderHook(() => useAgentRun())
    expect(result.current.running).toBe(false)

    act(() =>
      result.current.append({
        type: 'RUN_STARTED',
        runId: 'run-1',
        agent: 'analyst',
      }),
    )
    expect(result.current.running).toBe(true)
    expect(result.current.events).toHaveLength(1)

    act(() =>
      result.current.append({
        type: 'RUN_FINISHED',
        runId: 'run-1',
        outcome: 'success',
      }),
    )
    expect(result.current.running).toBe(false)
    expect(result.current.events.map((event) => event.type)).toEqual([
      'RUN_STARTED',
      'RUN_FINISHED',
    ])

    act(() => result.current.reset())
    expect(result.current.events).toEqual([])
    expect(result.current.running).toBe(false)
  })
})

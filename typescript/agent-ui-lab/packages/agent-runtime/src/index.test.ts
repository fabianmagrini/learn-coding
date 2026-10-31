import { describe, expect, it, vi } from 'vitest'
import { runMockAgent } from './index'

describe('agent runtime', () => {
  it('emits a correlated lifecycle in order', async () => {
    vi.spyOn(crypto, 'randomUUID').mockReturnValue(
      '00000000-0000-4000-8000-000000000001',
    )
    const events = []
    for await (const event of runMockAgent('case-agent', 'get-account'))
      events.push(event)
    expect(events.map((event) => event.type)).toEqual([
      'RUN_STARTED',
      'TOOL_CALL',
      'RUN_FINISHED',
    ])
    expect(
      events.every(
        (event) => event.runId === '00000000-0000-4000-8000-000000000001',
      ),
    ).toBe(true)
    expect(events[1]).toMatchObject({ tool: 'get-account', input: {} })
    expect(events[2]).toMatchObject({ outcome: 'success' })
  })
})

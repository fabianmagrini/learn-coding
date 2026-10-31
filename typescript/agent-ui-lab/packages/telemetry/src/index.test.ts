import { describe, expect, it, vi } from 'vitest'
import { startSpan } from './index'

describe('telemetry', () => {
  it('creates a correlated span with stable input attributes', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1234)
    vi.spyOn(crypto, 'randomUUID').mockReturnValue(
      '00000000-0000-4000-8000-000000000002',
    )
    expect(startSpan('tool.call', { tool: 'credit', approved: false })).toEqual(
      {
        id: '00000000-0000-4000-8000-000000000002',
        name: 'tool.call',
        startedAt: 1234,
        attributes: { tool: 'credit', approved: false },
      },
    )
  })
})

import { describe, expect, it, vi } from 'vitest'
import { delay, mockResponse } from './index'

describe('mock services', () => {
  it('resolves only after the configured latency', async () => {
    vi.useFakeTimers()
    let resolved = false
    const request = delay(250).then(() => {
      resolved = true
    })
    await vi.advanceTimersByTimeAsync(249)
    expect(resolved).toBe(false)
    await vi.advanceTimersByTimeAsync(1)
    await request
    expect(resolved).toBe(true)
    vi.useRealTimers()
  })

  it('returns a clone so callers cannot mutate fixtures', async () => {
    vi.useFakeTimers()
    const fixture = { items: [{ id: 1 }] }
    const request = mockResponse(fixture, 10)
    await vi.advanceTimersByTimeAsync(10)
    const result = await request
    result.items[0].id = 2
    expect(fixture.items[0].id).toBe(1)
    vi.useRealTimers()
  })
})

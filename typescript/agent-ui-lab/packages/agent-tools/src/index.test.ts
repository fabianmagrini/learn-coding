import { describe, expect, it, vi } from 'vitest'
import { defineTool } from './index'

describe('typed tools', () => {
  it('preserves metadata and executes the implementation', async () => {
    const execute = vi.fn(async (input: { caseId: string }) => ({
      eligible: input.caseId === 'case-1',
    }))
    const tool = defineTool({
      name: 'check-eligibility',
      description: 'Checks policy',
      execute,
    })
    await expect(tool.execute({ caseId: 'case-1' })).resolves.toEqual({
      eligible: true,
    })
    expect(tool.name).toBe('check-eligibility')
    expect(execute).toHaveBeenCalledOnce()
  })
})

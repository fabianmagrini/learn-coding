import { describe, expect, it } from 'vitest'
import { can, type Principal } from './index'

describe('authorization policy', () => {
  const analyst: Principal = {
    id: 'user-1',
    name: 'Analyst',
    permissions: ['agent:read', 'agent:execute'],
  }

  it('allows an explicitly granted permission', () =>
    expect(can(analyst, 'agent:execute')).toBe(true))
  it('denies a permission that was not granted', () =>
    expect(can(analyst, 'action:approve')).toBe(false))
  it('does not mutate the principal while checking', () => {
    can(analyst, 'agent:read')
    expect(analyst.permissions).toEqual(['agent:read', 'agent:execute'])
  })
})

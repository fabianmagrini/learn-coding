import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { PortfolioApp, type DemoId } from './PortfolioApp'

const operationalApps: {
  id: DemoId
  heading: string
  action: string
  approval: string
}[] = [
  {
    id: 'banking',
    heading: 'Banking Operations Copilot',
    action: 'Propose resolution',
    approval: 'Issue $840 provisional credit',
  },
  {
    id: 'review',
    heading: 'AI Pull Request Review Workbench',
    action: 'Generate review',
    approval: 'Publish review comment',
  },
  {
    id: 'incident',
    heading: 'Incident Commander',
    action: 'Prepare recovery',
    approval: 'Execute recovery plan',
  },
  {
    id: 'onboarding',
    heading: 'Customer Onboarding Orchestrator',
    action: 'Open intervention',
    approval: 'Resume workflow',
  },
  {
    id: 'analytics',
    heading: 'Generative Analytics Studio',
    action: 'Build analysis',
    approval: 'Publish generated view',
  },
  {
    id: 'document',
    heading: 'Collaborative Document Studio',
    action: 'Suggest revision',
    approval: 'Accept suggested revision',
  },
  {
    id: 'tower',
    heading: 'Agent Control Tower',
    action: 'Inspect trace',
    approval: 'Approve tool call',
  },
]

afterEach(() => vi.useRealTimers())

describe.each(operationalApps)(
  '$heading',
  ({ id, heading, action, approval }) => {
    it('renders its domain workspace and stops at human approval', async () => {
      vi.useFakeTimers()
      render(<PortfolioApp initialApp={id} showPortfolio={false} />)
      expect(
        screen.getByRole('heading', { level: 1, name: heading }),
      ).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: action }))
      expect(
        screen.getByRole('button', { name: /Agent working/ }),
      ).toBeDisabled()
      await act(async () => vi.runAllTimersAsync())
      expect(screen.getByText('Human approval required')).toBeInTheDocument()
      expect(screen.getByText(approval)).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: 'Approve' }))
      expect(
        screen.getByRole('button', { name: 'Approved' }),
      ).toBeInTheDocument()
    })
  },
)

describe('shared operational interactions', () => {
  it('changes agent context when a work item is selected', () => {
    render(<PortfolioApp initialApp="banking" showPortfolio={false} />)
    fireEvent.click(
      screen.getByRole('button', { name: /International transfer held/ }),
    )
    expect(screen.getAllByText('International transfer held')).toHaveLength(2)
    expect(screen.getAllByText('Noah Williams · $12,500')).toHaveLength(2)
  })

  it('sends a follow-up and clears the composer', () => {
    render(<PortfolioApp initialApp="analytics" showPortfolio={false} />)
    const input = screen.getByPlaceholderText('Ask the agent…')
    fireEvent.change(input, { target: { value: 'Compare with last quarter' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(
      screen.getByText(/incorporated “Compare with last quarter”/),
    ).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  it('records an explicit rejection decision', async () => {
    vi.useFakeTimers()
    render(<PortfolioApp initialApp="banking" showPortfolio={false} />)
    fireEvent.click(screen.getByRole('button', { name: 'Propose resolution' }))
    await act(async () => vi.runAllTimersAsync())
    fireEvent.click(screen.getByRole('button', { name: 'Reject' }))
    expect(screen.getByText('Action rejected')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Rejected' })).toBeInTheDocument()
  })

  it('navigates between all eight demos from the portfolio rail', () => {
    render(<PortfolioApp />)
    expect(
      screen
        .getByRole('navigation', { name: 'Demo applications' })
        .querySelectorAll('.rail-apps button'),
    ).toHaveLength(8)
    fireEvent.click(screen.getByTitle('AI Solution Designer'))
    expect(screen.getByText('Architecture Copilot')).toBeInTheDocument()
    fireEvent.click(screen.getByTitle('Agent Control Tower'))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Agent Control Tower' }),
    ).toBeInTheDocument()
  })
})

describe('solution designer', () => {
  it('applies an agent-requested cache addition to shared canvas state', () => {
    vi.useFakeTimers()
    render(<PortfolioApp initialApp="designer" showPortfolio={false} />)
    fireEvent.click(screen.getByRole('button', { name: '+ Add a cache' }))
    const composer = screen.getByPlaceholderText(
      'Ask about or change the design…',
    )
    expect(composer).toHaveValue('Add a cache for customer sessions')
    fireEvent.keyDown(composer, { key: 'Enter' })
    act(() => vi.advanceTimersByTime(1150))
    expect(screen.getAllByText('Session Cache').length).toBeGreaterThanOrEqual(
      1,
    )
    expect(screen.getByText('8 components · 7 connections')).toBeInTheDocument()
    expect(screen.getByText(/15-minute TTL/)).toBeInTheDocument()
  })
})

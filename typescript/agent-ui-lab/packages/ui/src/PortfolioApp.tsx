import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { useAgentRun } from '@agent-ui/ai-client'
import type { AgentEvent } from '@agent-ui/ag-ui-contracts'
import { runMockAgent } from '@agent-ui/agent-runtime'
import { can, type Principal } from '@agent-ui/auth'
import { mockResponse } from '@agent-ui/mock-services'
import { startSpan } from '@agent-ui/telemetry'
import {
  Activity,
  BarChart3,
  BookOpenText,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  FileCode2,
  FileText,
  Gauge,
  LayoutDashboard,
  Network,
  Play,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  UsersRound,
  Workflow,
  XCircle,
} from 'lucide-react'
import SolutionDesigner from './SolutionDesigner'

export type DemoId =
  | 'banking'
  | 'review'
  | 'incident'
  | 'designer'
  | 'onboarding'
  | 'analytics'
  | 'document'
  | 'tower'

export type Demo = {
  id: DemoId
  short: string
  name: string
  subtitle: string
  icon: typeof Bot
  accent: string
  metric: [string, string][]
  queueTitle: string
  queue: { title: string; meta: string; status: string }[]
  agentTitle: string
  agentMessage: string
  action: string
}

export const bankingDemo: Demo = {
  id: 'banking',
  short: 'Banking',
  name: 'Banking Operations Copilot',
  subtitle: 'Investigate, resolve and govern customer operations',
  icon: CircleDollarSign,
  accent: '#2563eb',
  metric: [
    ['Open cases', '24'],
    ['At risk', '3'],
    ['Resolved today', '18'],
  ],
  queueTitle: 'Customer cases',
  queue: [
    {
      title: 'Duplicate card charge',
      meta: 'Maya Chen · $840.00',
      status: 'High priority',
    },
    {
      title: 'International transfer held',
      meta: 'Noah Williams · $12,500',
      status: 'Investigating',
    },
    {
      title: 'Direct debit dispute',
      meta: 'Ava Thompson · $129.90',
      status: 'New',
    },
  ],
  agentTitle: 'Case investigator',
  agentMessage:
    'I found two matching authorisations and one settled transaction. The duplicate is eligible for an immediate provisional credit.',
  action: 'Propose resolution',
}
export const reviewDemo: Demo = {
  id: 'review',
  short: 'PR Review',
  name: 'AI Pull Request Review Workbench',
  subtitle: 'Structured risk analysis and human-approved engineering reviews',
  icon: FileCode2,
  accent: '#7c3aed',
  metric: [
    ['Files changed', '18'],
    ['Findings', '5'],
    ['Coverage delta', '+4.2%'],
  ],
  queueTitle: 'Changed files',
  queue: [
    {
      title: 'payment-service.ts',
      meta: '+84 −16 · payments',
      status: '2 findings',
    },
    {
      title: 'retry-policy.ts',
      meta: '+42 −8 · platform',
      status: '1 finding',
    },
    { title: 'payment.test.ts', meta: '+106 −2 · tests', status: 'Reviewed' },
  ],
  agentTitle: 'Review agent',
  agentMessage:
    'The new retry policy can submit the same payment twice when the upstream times out after processing. I prepared a focused idempotency test.',
  action: 'Generate review',
}
export const incidentDemo: Demo = {
  id: 'incident',
  short: 'Incident',
  name: 'Incident Commander',
  subtitle: 'Multi-agent investigation with a shared operational picture',
  icon: ShieldAlert,
  accent: '#dc4b3e',
  metric: [
    ['Severity', 'SEV-1'],
    ['Elapsed', '38m'],
    ['Agents active', '4'],
  ],
  queueTitle: 'Investigation threads',
  queue: [
    {
      title: 'API latency spike',
      meta: 'Telemetry agent · active',
      status: 'Correlated',
    },
    {
      title: 'Database saturation',
      meta: 'Data agent · active',
      status: 'Likely cause',
    },
    {
      title: 'Deploy comparison',
      meta: 'Change agent · complete',
      status: 'No regression',
    },
  ],
  agentTitle: 'Incident commander',
  agentMessage:
    'Connection pool exhaustion remains the leading hypothesis. A controlled pool increase should restore capacity while the data agent checks the slow query source.',
  action: 'Prepare recovery',
}
export const designerDemo: Demo = {
  id: 'designer',
  short: 'Designer',
  name: 'AI Solution Designer',
  subtitle: 'Collaborative architecture modelling and decision support',
  icon: Network,
  accent: '#6555dd',
  metric: [],
  queueTitle: '',
  queue: [],
  agentTitle: '',
  agentMessage: '',
  action: '',
}
export const onboardingDemo: Demo = {
  id: 'onboarding',
  short: 'Onboarding',
  name: 'Customer Onboarding Orchestrator',
  subtitle: 'Durable workflows, exception handling and intervention',
  icon: Workflow,
  accent: '#16876b',
  metric: [
    ['In progress', '42'],
    ['Needs review', '7'],
    ['SLA met', '96.8%'],
  ],
  queueTitle: 'Onboarding runs',
  queue: [
    {
      title: 'Aster & Co',
      meta: 'Business account · step 4/6',
      status: 'Needs review',
    },
    {
      title: 'Jordan Lee',
      meta: 'Personal account · step 5/6',
      status: 'Provisioning',
    },
    {
      title: 'Northstar Labs',
      meta: 'Business account · step 2/6',
      status: 'Verifying',
    },
  ],
  agentTitle: 'Workflow coordinator',
  agentMessage:
    'Aster & Co passed identity checks, but the beneficial-owner document is inconsistent with the registry record. Human review is required.',
  action: 'Open intervention',
}
export const analyticsDemo: Demo = {
  id: 'analytics',
  short: 'Analytics',
  name: 'Generative Analytics Studio',
  subtitle: 'Ask questions and compose governed data experiences',
  icon: BarChart3,
  accent: '#0b85a6',
  metric: [
    ['Revenue', '$8.42m'],
    ['vs last quarter', '+12.4%'],
    ['Active regions', '6'],
  ],
  queueTitle: 'Saved analyses',
  queue: [
    {
      title: 'Revenue by region',
      meta: 'Updated 2 minutes ago',
      status: 'Live',
    },
    { title: 'Customer retention', meta: 'Quarterly cohort', status: 'Saved' },
    {
      title: 'Margin exceptions',
      meta: '12 products flagged',
      status: 'Attention',
    },
  ],
  agentTitle: 'Analytics agent',
  agentMessage:
    'APAC drove 61% of quarter-over-quarter growth. Enterprise expansion in Australia is the strongest contributor, while Singapore slowed slightly.',
  action: 'Build analysis',
}
export const documentDemo: Demo = {
  id: 'document',
  short: 'Documents',
  name: 'Collaborative Document Studio',
  subtitle: 'Shared drafting, review and controlled acceptance of edits',
  icon: BookOpenText,
  accent: '#b66a1c',
  metric: [
    ['Words', '1,842'],
    ['Suggestions', '6'],
    ['Accepted', '14'],
  ],
  queueTitle: 'Document outline',
  queue: [
    {
      title: 'Executive summary',
      meta: '3 paragraphs',
      status: '2 suggestions',
    },
    { title: 'Proposed approach', meta: '8 paragraphs', status: 'Drafted' },
    { title: 'Commercial terms', meta: '4 paragraphs', status: 'Needs review' },
  ],
  agentTitle: 'Writing partner',
  agentMessage:
    'The executive summary explains the solution but not the commercial outcome. I drafted a tighter opening that foregrounds the 18% operating-cost reduction.',
  action: 'Suggest revision',
}
export const towerDemo: Demo = {
  id: 'tower',
  short: 'Control Tower',
  name: 'Agent Control Tower',
  subtitle: 'Observe, govern and replay every agent execution',
  icon: Gauge,
  accent: '#334155',
  metric: [
    ['Active agents', '12'],
    ['Runs today', '1,284'],
    ['Success rate', '98.7%'],
  ],
  queueTitle: 'Live executions',
  queue: [
    {
      title: 'case-investigator · 9f21',
      meta: 'Banking · 1m 18s',
      status: 'Awaiting approval',
    },
    {
      title: 'incident-telemetry · 41bd',
      meta: 'Incident · 38s',
      status: 'Running',
    },
    {
      title: 'analytics-query · 77ca',
      meta: 'Analytics · 12s',
      status: 'Complete',
    },
  ],
  agentTitle: 'Governance monitor',
  agentMessage:
    'One tool call is paused for approval. The banking agent is requesting write access to issue a provisional credit of $840.',
  action: 'Inspect trace',
}

const demos: Demo[] = [
  bankingDemo,
  reviewDemo,
  incidentDemo,
  designerDemo,
  onboardingDemo,
  analyticsDemo,
  documentDemo,
  towerDemo,
]

const demoPrincipal: Principal = {
  id: 'demo-user',
  name: 'Demo operator',
  permissions: ['agent:read', 'agent:execute', 'action:approve'],
}

export function PortfolioApp({
  initialApp = 'banking',
  showPortfolio = true,
}: {
  initialApp?: DemoId
  showPortfolio?: boolean
}) {
  const [active, setActive] = useState<DemoId>(initialApp)
  const [launcher, setLauncher] = useState(false)
  const demo = demos.find((d) => d.id === active)!

  return (
    <div className={`portfolio-shell ${showPortfolio ? '' : 'standalone-app'}`}>
      {showPortfolio && (
        <nav className="app-rail" aria-label="Demo applications">
          <button
            className="portfolio-mark"
            onClick={() => setLauncher((v) => !v)}
            aria-label="Open app launcher"
          >
            <Sparkles size={18} />
          </button>
          <div className="rail-apps">
            {demos.map((d) => {
              const Icon = d.icon
              return (
                <button
                  key={d.id}
                  className={active === d.id ? 'active' : ''}
                  style={{ '--app-color': d.accent } as CSSProperties}
                  onClick={() => {
                    setActive(d.id)
                    setLauncher(false)
                  }}
                  title={d.name}
                >
                  <Icon size={18} />
                  <span>{d.short}</span>
                </button>
              )
            })}
          </div>
          <div className="rail-avatar">FM</div>
        </nav>
      )}
      {showPortfolio && launcher && (
        <div className="app-launcher">
          <div className="launcher-head">
            <div>
              <span>Agent UI Lab</span>
              <b>Demo portfolio</b>
            </div>
            <button
              aria-label="Close app launcher"
              onClick={() => setLauncher(false)}
            >
              <XCircle size={17} />
            </button>
          </div>
          <div className="launcher-grid">
            {demos.map((d) => {
              const Icon = d.icon
              return (
                <button
                  key={d.id}
                  onClick={() => {
                    setActive(d.id)
                    setLauncher(false)
                  }}
                >
                  <span
                    style={{ background: `${d.accent}16`, color: d.accent }}
                  >
                    <Icon size={20} />
                  </span>
                  <b>{d.name}</b>
                  <small>{d.subtitle}</small>
                </button>
              )
            })}
          </div>
        </div>
      )}
      <div className="demo-surface" key={active}>
        {active === 'designer' ? (
          <SolutionDesigner />
        ) : (
          <OperationsDemo demo={demo} />
        )}
      </div>
    </div>
  )
}

export function OperationsDemo({ demo }: { demo: Demo }) {
  const [selected, setSelected] = useState(0)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [decision, setDecision] = useState<'approved' | 'rejected' | null>(null)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([demo.agentMessage])
  const runVersion = useRef(0)
  const { append } = useAgentRun()
  const Icon = demo.icon

  useEffect(() => {
    setSelected(0)
    setDone(false)
    setDecision(null)
    setMessages([demo.agentMessage])
  }, [demo])
  useEffect(
    () => () => {
      runVersion.current += 1
    },
    [],
  )
  const run = async () => {
    const version = ++runVersion.current
    setRunning(true)
    setDone(false)
    setDecision(null)
    const span = startSpan(`${demo.id}.agent-run`, { demo: demo.id })
    let terminal: AgentEvent | null = null
    for await (const event of runMockAgent(demo.agentTitle, demo.action)) {
      if (event.type === 'RUN_FINISHED') terminal = event
      else append(event)
    }
    await mockResponse(null, 1100)
    if (version !== runVersion.current) return
    if (terminal) append(terminal)
    span.endedAt = Date.now()
    setRunning(false)
    setDone(true)
  }
  const send = () => {
    if (!input.trim()) return
    setMessages((m) => [
      ...m,
      `I’ve incorporated “${input.trim()}” into the working context. The recommendation and audit record are updated.`,
    ])
    setInput('')
  }

  return (
    <div
      className="ops-app"
      style={{ '--accent': demo.accent } as CSSProperties}
    >
      <header className="ops-header">
        <div className="ops-title">
          <span>
            <Icon size={18} />
          </span>
          <div>
            <b>{demo.name}</b>
            <small>{demo.subtitle}</small>
          </div>
        </div>
        <div className="ops-search">
          <Search size={14} />
          <span>Search workspace</span>
          <kbd>⌘ K</kbd>
        </div>
        <div className="ops-header-actions">
          <span className="environment">
            <i /> Demo environment
          </span>
          <button>Share</button>
          <div className="ops-avatar">FM</div>
        </div>
      </header>
      <div className="ops-body">
        <aside className="ops-nav">
          <p>Workspace</p>
          <button className="active">
            <LayoutDashboard size={15} /> Overview
          </button>
          <button>
            <Activity size={15} /> Activity
          </button>
          <button>
            <FileText size={15} /> Audit trail
          </button>
          <p>Views</p>
          <button>
            <CheckCircle2 size={15} /> Completed
          </button>
          <button>
            <UsersRound size={15} /> Assigned to me <span>4</span>
          </button>
          <div className="architecture-note">
            <Sparkles size={15} />
            <b>Agent-native demo</b>
            <small>Typed tools · AG-UI events · Human oversight</small>
          </div>
        </aside>
        <main className="ops-main">
          <div className="ops-page-head">
            <div>
              <span className="ops-eyebrow">Live workspace</span>
              <h1>{demo.name}</h1>
              <p>{demo.subtitle}</p>
            </div>
            <button
              className="run-button"
              onClick={() => void run()}
              disabled={running}
            >
              {running ? (
                <>
                  <i /> Agent working…
                </>
              ) : (
                <>
                  <Play size={14} /> {demo.action}
                </>
              )}
            </button>
          </div>
          <div className="metric-row">
            {demo.metric.map(([label, value]) => (
              <div className="metric-card" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
                <small>
                  <Activity size={11} /> Live from agent state
                </small>
              </div>
            ))}
          </div>
          <SignaturePanel id={demo.id} running={running} done={done} />
          <section className="work-card">
            <div className="work-card-head">
              <div>
                <span className="ops-eyebrow">Active work</span>
                <h2>{demo.queueTitle}</h2>
              </div>
              <button>
                View all <ChevronRight size={13} />
              </button>
            </div>
            <div className="work-table">
              {demo.queue.map((item, i) => (
                <button
                  key={item.title}
                  className={selected === i ? 'selected' : ''}
                  onClick={() => setSelected(i)}
                >
                  <span className="row-index">0{i + 1}</span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.meta}</small>
                  </span>
                  <em>{item.status}</em>
                  <ChevronRight size={14} />
                </button>
              ))}
            </div>
          </section>
        </main>
        <aside className="agent-drawer">
          <div className="agent-head">
            <span>
              <Bot size={17} />
            </span>
            <div>
              <b>{demo.agentTitle}</b>
              <small>
                <i /> Connected to workspace
              </small>
            </div>
          </div>
          <div className="agent-context">
            <span>Current context</span>
            <b>{demo.queue[selected]?.title}</b>
            <small>{demo.queue[selected]?.meta}</small>
          </div>
          <div className="agent-thread">
            <div className="agent-event">
              <Activity size={13} />
              <span>Context loaded</span>
              <time>now</time>
            </div>
            {messages.map((m, i) => (
              <div className="agent-message" key={i}>
                <span>
                  <Sparkles size={13} />
                </span>
                <div>
                  <b>Agent</b>
                  <p>{m}</p>
                </div>
              </div>
            ))}
            {done && (
              <ApprovalCard
                demo={demo.id}
                decision={decision}
                onApprove={() =>
                  can(demoPrincipal, 'action:approve') &&
                  setDecision('approved')
                }
                onReject={() => setDecision('rejected')}
              />
            )}
          </div>
          <div className="agent-compose">
            <div>
              <input
                aria-label="Ask the agent"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask the agent…"
              />
              <button aria-label="Send message" onClick={send}>
                <Send size={14} />
              </button>
            </div>
            <small>Changes are captured in the audit trail</small>
          </div>
        </aside>
      </div>
    </div>
  )
}

function SignaturePanel({
  id,
  running,
  done,
}: {
  id: DemoId
  running: boolean
  done: boolean
}) {
  if (id === 'analytics')
    return (
      <section className="signature-panel chart-panel">
        <div className="signature-copy">
          <span className="ops-eyebrow">Generated insight</span>
          <h2>Quarterly revenue by region</h2>
          <p>
            {done
              ? 'APAC expansion explains most of the variance. The generated view is restricted to approved chart primitives.'
              : 'Ask the analytics agent to build and explain a governed view.'}
          </p>
        </div>
        <div className="bar-chart">
          {[58, 74, 48, 82, 63, 91].map((h, i) => (
            <div key={i}>
              <i style={{ height: `${running ? 20 : h}%` }} />
              <span>{['NA', 'UK', 'EU', 'AU', 'SG', 'JP'][i]}</span>
            </div>
          ))}
        </div>
      </section>
    )
  if (id === 'incident')
    return (
      <section className="signature-panel incident-panel">
        <div className="pulse-map">
          <span className="service core">API</span>
          <span className="service db">DB</span>
          <span className="service worker">Jobs</span>
          <i className={running ? 'running' : ''} />
        </div>
        <div className="signature-copy">
          <span className="ops-eyebrow">
            Leading hypothesis · 78% confidence
          </span>
          <h2>Connection pool exhaustion</h2>
          <p>
            {done
              ? 'Recovery plan prepared: increase pool ceiling, drain unhealthy pods, then validate p95 latency.'
              : 'Four specialist agents are correlating telemetry, changes and dependencies.'}
          </p>
        </div>
      </section>
    )
  if (id === 'onboarding')
    return (
      <section className="signature-panel workflow-panel">
        <div className="workflow-track">
          {['Identity', 'Documents', 'Risk', 'Provision', 'Welcome'].map(
            (s, i) => (
              <div
                className={
                  i < 2 || done ? 'complete' : i === 2 ? 'current' : ''
                }
                key={s}
              >
                <span>{i < 2 || done ? <Check size={13} /> : i + 1}</span>
                <b>{s}</b>
              </div>
            ),
          )}
        </div>
        <p>
          {done
            ? 'Intervention prepared with the inconsistent fields highlighted for review.'
            : 'Durable run paused safely at a human-review boundary.'}
        </p>
      </section>
    )
  if (id === 'document')
    return (
      <section className="signature-panel document-panel">
        <div className="document-page">
          <span>EXECUTIVE SUMMARY</span>
          <p>
            Northstar can modernise its service operations through a unified
            platform that{' '}
            <mark>reduces operating costs by an estimated 18%</mark> while
            improving response times.
          </p>
        </div>
        <div className="signature-copy">
          <span className="ops-eyebrow">Proposed edit</span>
          <h2>Lead with the outcome</h2>
          <p>
            {done
              ? 'Revision ready to accept or reject. The source paragraph remains unchanged until approval.'
              : 'The agent tracks suggestions separately from authoritative document state.'}
          </p>
        </div>
      </section>
    )
  if (id === 'review')
    return (
      <section className="signature-panel code-panel">
        <pre>
          <span>+ const key = request.headers['idempotency-key']</span>
          {'\n'}
          <em>
            + await payments.create(payload, {'{'} key {'}'})
          </em>
          {'\n'}
          <span>- return retry(() =&gt; payments.create(payload))</span>
        </pre>
        <div className="signature-copy">
          <span className="ops-eyebrow">High confidence finding</span>
          <h2>Duplicate submission risk</h2>
          <p>
            {done
              ? 'Review comment and regression test generated for engineer approval.'
              : 'The agent is tracing control flow across the changed files.'}
          </p>
        </div>
      </section>
    )
  if (id === 'tower')
    return (
      <section className="signature-panel trace-panel">
        <div>
          {[
            'AGENT_START',
            'TOOL_CALL · getAccount',
            'APPROVAL_REQUEST',
            'STATE_DELTA',
          ].map((e, i) => (
            <span key={e} className={i === 2 ? 'warn' : ''}>
              <i />
              {e}
              <time>+{i * 318}ms</time>
            </span>
          ))}
        </div>
        <div className="signature-copy">
          <span className="ops-eyebrow">Execution trace</span>
          <h2>case-investigator · 9f21</h2>
          <p>
            {done
              ? 'Replay snapshot prepared with inputs, tool results and state deltas.'
              : 'Inspect the exact event stream before approving the write operation.'}
          </p>
        </div>
      </section>
    )
  return (
    <section className="signature-panel banking-panel">
      <div className="account-card">
        <span>Available balance</span>
        <strong>$14,280.42</strong>
        <small>Everyday account · •• 4821</small>
      </div>
      <div className="transaction-list">
        <span>
          <i />
          COASTAL AIRLINES <b>−$840.00</b>
        </span>
        <span>
          <i />
          COASTAL AIRLINES <b>−$840.00</b>
        </span>
        <span>
          <CheckCircle2 size={14} />
          Duplicate match <b>99%</b>
        </span>
      </div>
      <div className="signature-copy">
        <span className="ops-eyebrow">Investigation summary</span>
        <h2>Probable duplicate charge</h2>
        <p>
          {done
            ? 'Provisional credit prepared. Approval is required before any account write occurs.'
            : 'The agent is matching authorisations, settlements and dispute policy.'}
        </p>
      </div>
    </section>
  )
}

function ApprovalCard({
  demo,
  decision,
  onApprove,
  onReject,
}: {
  demo: DemoId
  decision: 'approved' | 'rejected' | null
  onApprove: () => void
  onReject: () => void
}) {
  const labels: Partial<Record<DemoId, string>> = {
    banking: 'Issue $840 provisional credit',
    review: 'Publish review comment',
    incident: 'Execute recovery plan',
    onboarding: 'Resume workflow',
    document: 'Accept suggested revision',
    tower: 'Approve tool call',
    analytics: 'Publish generated view',
  }
  return (
    <div className="approval-request">
      <span>
        <ShieldAlert size={15} />
      </span>
      <div>
        <b>
          {decision === 'rejected'
            ? 'Action rejected'
            : decision === 'approved'
              ? 'Action approved'
              : 'Human approval required'}
        </b>
        <p>{labels[demo] ?? 'Apply proposed action'}</p>
        <div>
          {decision ? (
            <button className={decision}>
              {decision === 'approved' ? (
                <>
                  <Check size={13} /> Approved
                </>
              ) : (
                'Rejected'
              )}
            </button>
          ) : (
            <>
              <button onClick={onApprove}>Approve</button>
              <button onClick={onReject}>Reject</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default PortfolioApp

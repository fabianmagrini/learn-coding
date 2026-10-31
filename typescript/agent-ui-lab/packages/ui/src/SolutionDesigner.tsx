import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  Box,
  Braces,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Clock3,
  Cloud,
  Code2,
  Database,
  GitBranch,
  GripVertical,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  MousePointer2,
  Network,
  PanelLeftClose,
  Play,
  Plus,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Undo2,
  UserRound,
  Workflow,
  X,
  Zap,
} from 'lucide-react'

type NodeKind = 'client' | 'service' | 'workflow' | 'system' | 'data'
type ArchitectureNode = {
  id: string
  name: string
  tech: string
  kind: NodeKind
  x: number
  y: number
  status?: string
}
type Edge = { from: string; to: string; label: string }

const initialNodes: ArchitectureNode[] = [
  {
    id: 'web',
    name: 'Customer Portal',
    tech: 'React + TypeScript',
    kind: 'client',
    x: 62,
    y: 72,
    status: 'Public',
  },
  {
    id: 'bff',
    name: 'Experience BFF',
    tech: 'Node.js · Fastify',
    kind: 'service',
    x: 300,
    y: 72,
    status: 'Private',
  },
  {
    id: 'flow',
    name: 'Onboarding Workflow',
    tech: 'Temporal',
    kind: 'workflow',
    x: 300,
    y: 235,
    status: 'Private',
  },
  {
    id: 'identity',
    name: 'Identity Service',
    tech: 'REST API',
    kind: 'system',
    x: 552,
    y: 40,
    status: 'External',
  },
  {
    id: 'core',
    name: 'Core Banking',
    tech: 'ISO 20022',
    kind: 'system',
    x: 552,
    y: 184,
    status: 'External',
  },
  {
    id: 'crm',
    name: 'Customer CRM',
    tech: 'Salesforce',
    kind: 'system',
    x: 552,
    y: 328,
    status: 'External',
  },
  {
    id: 'store',
    name: 'Application Store',
    tech: 'PostgreSQL',
    kind: 'data',
    x: 62,
    y: 278,
    status: 'Encrypted',
  },
]

const edges: Edge[] = [
  { from: 'web', to: 'bff', label: 'HTTPS' },
  { from: 'bff', to: 'flow', label: 'Commands' },
  { from: 'flow', to: 'identity', label: 'Verify' },
  { from: 'flow', to: 'core', label: 'Provision' },
  { from: 'flow', to: 'crm', label: 'Synchronise' },
  { from: 'flow', to: 'store', label: 'Persist' },
]

const iconFor: Record<NodeKind, typeof Box> = {
  client: Code2,
  service: Braces,
  workflow: Workflow,
  system: Cloud,
  data: Database,
}
const kindLabel: Record<NodeKind, string> = {
  client: 'Interface',
  service: 'Service',
  workflow: 'Orchestrator',
  system: 'System',
  data: 'Data store',
}

const findings = [
  {
    level: 'high',
    title: 'Single workflow dependency',
    text: 'Temporal is a critical path without a documented failover region.',
  },
  {
    level: 'medium',
    title: 'CRM consistency model',
    text: 'Define how delayed Salesforce updates are reconciled.',
  },
  {
    level: 'good',
    title: 'Clear trust boundaries',
    text: 'External systems are isolated behind the workflow layer.',
  },
]

/** Editable architecture workspace shared by the standalone app and portfolio shell. */
export function SolutionDesigner() {
  const [nodes, setNodes] = useState(initialNodes)
  const [selected, setSelected] = useState<string | null>('flow')
  const [rightTab, setRightTab] = useState<'agent' | 'insights'>('agent')
  const [prompt, setPrompt] = useState('')
  const [working, setWorking] = useState(false)
  const [approved, setApproved] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'agent',
      text: 'I mapped your onboarding platform into seven components and six dependencies. I also found two design questions worth resolving.',
    },
  ])
  const [activity, setActivity] = useState([
    'Architecture model generated',
    'Trust boundaries analysed',
    '3 design findings prepared',
  ])
  const dragging = useRef<{ id: string; dx: number; dy: number } | null>(null)
  const canvas = useRef<HTMLDivElement>(null)
  const nodesRef = useRef(nodes)
  const agentTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const active = nodes.find((n) => n.id === selected)
  const activeEdges = useMemo<Edge[]>(
    () =>
      nodes.some((node) => node.id === 'cache')
        ? [...edges, { from: 'bff', to: 'cache', label: 'Session' }]
        : edges,
    [nodes],
  )

  const edgeLines = useMemo(
    () =>
      activeEdges.map((edge) => {
        const a = nodes.find((n) => n.id === edge.from)!,
          b = nodes.find((n) => n.id === edge.to)!
        const x1 = a.x + 180,
          y1 = a.y + 44,
          x2 = b.x,
          y2 = b.y + 44
        return { ...edge, x1, y1, x2, y2 }
      }),
    [activeEdges, nodes],
  )

  useEffect(() => {
    nodesRef.current = nodes
  }, [nodes])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!dragging.current || !canvas.current) return
      const rect = canvas.current.getBoundingClientRect()
      const x = Math.max(
        12,
        Math.min(rect.width - 196, e.clientX - rect.left - dragging.current.dx),
      )
      const y = Math.max(
        12,
        Math.min(rect.height - 100, e.clientY - rect.top - dragging.current.dy),
      )
      setNodes((ns) =>
        ns.map((n) => (n.id === dragging.current?.id ? { ...n, x, y } : n)),
      )
    }
    const up = () => {
      if (dragging.current)
        setActivity((a) =>
          [
            `${nodesRef.current.find((n) => n.id === dragging.current?.id)?.name ?? 'Component'} position updated`,
            ...a,
          ].slice(0, 4),
        )
      dragging.current = null
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  useEffect(
    () => () => {
      if (agentTimer.current) clearTimeout(agentTimer.current)
    },
    [],
  )

  const runAgent = () => {
    if (!prompt.trim() || working) return
    const ask = prompt.trim()
    setPrompt('')
    setMessages((m) => [...m, { role: 'user', text: ask }])
    setWorking(true)
    agentTimer.current = setTimeout(() => {
      const lower = ask.toLowerCase()
      if (lower.includes('cache') && !nodes.some((n) => n.id === 'cache')) {
        setNodes((n) => [
          ...n,
          {
            id: 'cache',
            name: 'Session Cache',
            tech: 'Redis',
            kind: 'data',
            x: 74,
            y: 420,
            status: 'Private',
          },
        ])
        setMessages((m) => [
          ...m,
          {
            role: 'agent',
            text: 'I added a Redis session cache beside the application store. It reduces repeated identity lookups; I recommend a 15-minute TTL and no PII in cached values.',
          },
        ])
        setActivity((a) =>
          [
            'Session Cache added by agent',
            'Data handling policy checked',
            ...a,
          ].slice(0, 4),
        )
      } else {
        setMessages((m) => [
          ...m,
          {
            role: 'agent',
            text: 'I reviewed that change against the current model. The design remains coherent; I would document the failure mode and add an explicit owner before approval.',
          },
        ])
        setActivity((a) =>
          [
            'User request analysed',
            'Architecture context reconciled',
            ...a,
          ].slice(0, 4),
        )
      }
      setWorking(false)
      agentTimer.current = null
    }, 1150)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Network size={19} />
          </div>
          <span>Arcwell</span>
          <span className="product-pill">Solution Designer</span>
        </div>
        <div className="project-title">
          <span>Customer onboarding platform</span>
          <ChevronDown size={14} />
          <span className="saved">
            <Check size={13} /> Saved
          </span>
        </div>
        <div className="top-actions">
          <button aria-label="Undo last change" className="icon-button">
            <Undo2 size={16} />
          </button>
          <button className="share-button">
            <UserRound size={15} /> Share
          </button>
          <button className="primary-button" onClick={() => setApproved(true)}>
            {approved ? (
              <>
                <CheckCircle2 size={15} /> Approved
              </>
            ) : (
              <>
                <Play size={14} /> Review design
              </>
            )}
          </button>
          <div className="avatar">FM</div>
        </div>
      </header>

      <main className="workspace">
        <aside className="left-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Architecture</span>
              <h2>Components</h2>
            </div>
            <button
              aria-label="Collapse component panel"
              className="icon-button"
            >
              <PanelLeftClose size={16} />
            </button>
          </div>
          <div className="search">
            <Search size={15} />
            <input
              aria-label="Find a component"
              placeholder="Find a component"
            />
          </div>
          <div className="component-list">
            {(
              ['client', 'service', 'workflow', 'data', 'system'] as NodeKind[]
            ).map((kind) => (
              <div className="component-group" key={kind}>
                <div className="group-label">
                  {kindLabel[kind]}s{' '}
                  <span>{nodes.filter((n) => n.kind === kind).length}</span>
                </div>
                {nodes
                  .filter((n) => n.kind === kind)
                  .map((n) => {
                    const Icon = iconFor[n.kind]
                    return (
                      <button
                        key={n.id}
                        className={`list-item ${selected === n.id ? 'active' : ''}`}
                        onClick={() => setSelected(n.id)}
                      >
                        <span className={`type-icon ${n.kind}`}>
                          <Icon size={15} />
                        </span>
                        <span>
                          <b>{n.name}</b>
                          <small>{n.tech}</small>
                        </span>
                        <ChevronRight size={14} />
                      </button>
                    )
                  })}
              </div>
            ))}
          </div>
          <button className="add-component">
            <Plus size={15} /> Add component
          </button>
        </aside>

        <section className="center-stage">
          <div className="canvas-toolbar">
            <div className="view-tabs">
              <button className="active">
                <Network size={15} /> Architecture
              </button>
              <button>
                <GitBranch size={15} /> Decisions <span>3</span>
              </button>
            </div>
            <div className="zoom-controls">
              <button aria-label="Select tool">
                <MousePointer2 size={15} />
              </button>
              <span>100%</span>
              <button aria-label="Zoom out">−</button>
              <button aria-label="Zoom in">+</button>
            </div>
          </div>
          <div
            className="canvas"
            ref={canvas}
            onClick={() => setSelected(null)}
          >
            <svg className="connections">
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#78859a" />
                </marker>
              </defs>
              {edgeLines.map((e) => (
                <g key={`${e.from}-${e.to}`}>
                  <path
                    d={`M${e.x1},${e.y1} C${(e.x1 + e.x2) / 2},${e.y1} ${(e.x1 + e.x2) / 2},${e.y2} ${e.x2},${e.y2}`}
                  />
                  <text x={(e.x1 + e.x2) / 2} y={(e.y1 + e.y2) / 2 - 6}>
                    {e.label}
                  </text>
                </g>
              ))}
            </svg>
            {nodes.map((n) => {
              const Icon = iconFor[n.kind]
              return (
                <div
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${n.name}, ${n.tech}`}
                  className={`arch-node ${n.kind} ${selected === n.id ? 'selected' : ''}`}
                  style={{ left: n.x, top: n.y }}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelected(n.id)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelected(n.id)
                    }
                  }}
                  onPointerDown={(e) => {
                    const r = e.currentTarget.getBoundingClientRect()
                    dragging.current = {
                      id: n.id,
                      dx: e.clientX - r.left,
                      dy: e.clientY - r.top,
                    }
                  }}
                >
                  <div className="node-grip">
                    <GripVertical size={12} />
                  </div>
                  <div className="node-main">
                    <span className={`type-icon ${n.kind}`}>
                      <Icon size={16} />
                    </span>
                    <div>
                      <strong>{n.name}</strong>
                      <small>{n.tech}</small>
                    </div>
                  </div>
                  <div className="node-meta">
                    <span>
                      <CircleDot size={9} />
                      {n.status}
                    </span>
                    <ChevronRight size={13} />
                  </div>
                </div>
              )
            })}
            <div className="legend">
              <span>
                <i className="client-dot" />
                Interface
              </span>
              <span>
                <i className="service-dot" />
                Service
              </span>
              <span>
                <i className="workflow-dot" />
                Workflow
              </span>
              <span>
                <i className="system-dot" />
                External
              </span>
            </div>
          </div>
          <div className="status-strip">
            <div>
              <span className="live-dot" /> Agent state synced
            </div>
            <div>
              <Activity size={13} /> {nodes.length} components ·{' '}
              {activeEdges.length} connections
            </div>
            <div>
              <Clock3 size={13} /> Updated just now
            </div>
          </div>
        </section>

        <aside className="right-panel">
          <div className="right-tabs">
            <button
              className={rightTab === 'agent' ? 'active' : ''}
              onClick={() => setRightTab('agent')}
            >
              <Sparkles size={15} /> Copilot
            </button>
            <button
              className={rightTab === 'insights' ? 'active' : ''}
              onClick={() => setRightTab('insights')}
            >
              <ShieldCheck size={15} /> Review <span>2</span>
            </button>
          </div>
          {rightTab === 'agent' ? (
            <>
              <div className="agent-context">
                <div className="agent-badge">
                  <Bot size={17} />
                </div>
                <div>
                  <b>Architecture Copilot</b>
                  <span>
                    <i /> Connected to canvas
                  </span>
                </div>
                <button aria-label="Copilot settings" className="icon-button">
                  <Settings2 size={15} />
                </button>
              </div>
              <div className="messages">
                <div className="context-card">
                  <Zap size={14} />
                  <div>
                    <b>Working context</b>
                    <span>
                      {nodes.length} components, {edges.length} connections, 3
                      constraints
                    </span>
                  </div>
                </div>
                {messages.map((m, i) => (
                  <div key={i} className={`message ${m.role}`}>
                    <div className="message-icon">
                      {m.role === 'agent' ? (
                        <Sparkles size={14} />
                      ) : (
                        <UserRound size={14} />
                      )}
                    </div>
                    <div>
                      <span>{m.role === 'agent' ? 'Arcwell' : 'You'}</span>
                      <p>{m.text}</p>
                      {i === 0 && (
                        <div className="message-actions">
                          <button onClick={() => setRightTab('insights')}>
                            View findings
                          </button>
                          <button>Explain design</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {working && (
                  <div className="thinking">
                    <i />
                    <i />
                    <i />
                    <span>Analysing architecture</span>
                  </div>
                )}
                <div className="activity-log">
                  <div className="activity-title">
                    <Activity size={13} /> Recent agent activity
                  </div>
                  {activity.slice(0, 3).map((a, i) => (
                    <div key={a}>
                      <Check size={12} />
                      <span>{a}</span>
                      <small>{i === 0 ? 'now' : `${i + 1}m`}</small>
                    </div>
                  ))}
                </div>
              </div>
              <div className="composer">
                <div className="suggestions">
                  <button
                    onClick={() =>
                      setPrompt('Add a cache for customer sessions')
                    }
                  >
                    + Add a cache
                  </button>
                  <button onClick={() => setPrompt('Review failure modes')}>
                    Review resilience
                  </button>
                </div>
                <div className="compose-box">
                  <textarea
                    aria-label="Ask about or change the design"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        runAgent()
                      }
                    }}
                    placeholder="Ask about or change the design…"
                  />
                  <button
                    aria-label="Send design request"
                    onClick={runAgent}
                    disabled={!prompt.trim() || working}
                  >
                    <Send size={15} />
                  </button>
                </div>
                <small>Arcwell can make changes to your canvas</small>
              </div>
            </>
          ) : (
            <div className="review-panel">
              <div className="review-score">
                <div className="score-ring">82</div>
                <div>
                  <b>Ready with changes</b>
                  <span>Strong foundation, with two items to resolve.</span>
                </div>
              </div>
              <h3>Design findings</h3>
              {findings.map((f) => (
                <div className={`finding ${f.level}`} key={f.title}>
                  {f.level === 'high' ? (
                    <AlertTriangle size={16} />
                  ) : f.level === 'good' ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <CircleDot size={16} />
                  )}
                  <div>
                    <b>{f.title}</b>
                    <p>{f.text}</p>
                    <button>
                      Resolve <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
              <div className="approval-card">
                <LockKeyhole size={17} />
                <div>
                  <b>Approval required</b>
                  <p>
                    Publishing creates version 1.0 and locks the current
                    decision record.
                  </p>
                </div>
                <button onClick={() => setApproved(true)}>
                  {approved ? (
                    <>
                      <Check size={14} /> Approved
                    </>
                  ) : (
                    'Approve design'
                  )}
                </button>
              </div>
            </div>
          )}
        </aside>
      </main>

      {active && (
        <div className="property-popover">
          <button
            aria-label="Close component properties"
            className="close-popover"
            onClick={() => setSelected(null)}
          >
            <X size={14} />
          </button>
          <span className="eyebrow">Selected component</span>
          <div className="property-title">
            <span className={`type-icon ${active.kind}`}>
              {(() => {
                const Icon = iconFor[active.kind]
                return <Icon size={17} />
              })()}
            </span>
            <div>
              <b>{active.name}</b>
              <small>{kindLabel[active.kind]}</small>
            </div>
          </div>
          <label>
            Name
            <input
              value={active.name}
              onChange={(e) =>
                setNodes((ns) =>
                  ns.map((n) =>
                    n.id === active.id ? { ...n, name: e.target.value } : n,
                  ),
                )
              }
            />
          </label>
          <label>
            Technology
            <input
              value={active.tech}
              onChange={(e) =>
                setNodes((ns) =>
                  ns.map((n) =>
                    n.id === active.id ? { ...n, tech: e.target.value } : n,
                  ),
                )
              }
            />
          </label>
          <button className="detail-button">
            Open details <ArrowRight size={13} />
          </button>
        </div>
      )}
    </div>
  )
}

export default SolutionDesigner

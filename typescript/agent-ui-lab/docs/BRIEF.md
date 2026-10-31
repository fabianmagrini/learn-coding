# Product brief

## Agent-native demo portfolio

Build a portfolio of eight small, progressively sophisticated applications instead of one large showcase. Each application demonstrates a distinct part of agent-native software engineering while sharing a visual system and platform layer.

The portfolio should answer four architectural questions:

1. Can TanStack AI serve as the default TypeScript AI SDK and agent runtime?
2. Can React and AG-UI provide a clean event-driven boundary between applications and agents?
3. Where do CopilotKit shared state, generative UI and human-agent collaboration add enough value to justify the dependency?
4. Can one platform layer make different agent experiences consistent without erasing their domain-specific interaction models?

TanStack AI already supports client tools and approval interrupts. CopilotKit should therefore be used selectively for higher-level collaboration patterns rather than mounted on every screen by default.

## Application portfolio

### 1. Banking Operations Copilot

An AI assistant embedded in a banker's workspace. It investigates customer issues, displays relevant accounts, proposes resolutions and requests approval before taking action.

**Primary stack:** TanStack AI, AG-UI and CopilotKit.

**Demonstrates:** frontend tools, contextual awareness, shared state, approval workflows and generative UI.

### 2. AI Pull Request Review Workbench

An agent analyses pull-request changes, identifies risks, proposes tests and generates a review summary. Engineers can accept, reject or revise its recommendations.

**Primary stack:** TanStack AI and AG-UI.

**Demonstrates:** typed tools, agent streaming, structured output, code-review integrations and human approval.

### 3. Incident Commander

Multiple agents investigate an operational incident, correlate telemetry, build hypotheses and propose recovery actions.

**Primary stack:** TanStack AI, AG-UI and CopilotKit.

**Demonstrates:** long-running agents, multi-agent progress, shared incident state, approvals and collaborative decisions.

### 4. AI Solution Designer

Users describe a system in natural language and collaborate with an agent on architecture components, relationships, trade-offs and architecture decision records.

**Primary stack:** TanStack AI, AG-UI, CopilotKit, React and an editable diagram surface.

**Demonstrates:** bidirectional state, editable generated diagrams, agent-driven canvas updates and iterative collaboration.

The critical interaction occurs after generation: when a user drags a node, changes a technology or removes a component, the agent understands the delta and updates its recommendations without rebuilding the entire diagram.

### 5. Customer Onboarding Orchestrator

Agents coordinate onboarding tasks across mock identity verification, account provisioning and document services while handling exceptions and approvals.

**Primary stack:** TanStack AI, AG-UI and CopilotKit.

**Demonstrates:** durable workflows, branching execution, human intervention, resumability and audit trails.

### 6. Generative Analytics Studio

Users ask questions about structured datasets. The agent produces charts, tables and filters from an approved React component registry.

**Primary stack:** TanStack AI and AG-UI, with optional CopilotKit.

**Demonstrates:** generative UI, structured tool output, streaming results and controlled components.

### 7. Collaborative Document Studio

A document editor in which a user and an agent develop proposals, review policies and edit structured content together.

**Primary stack:** TanStack AI, AG-UI and CopilotKit.

**Demonstrates:** shared document state, streaming edits, acceptance or rejection of changes and context-aware collaboration.

### 8. Agent Control Tower

A developer console showing active agents, execution traces, tool calls, event streams, token usage and approval requests across the portfolio.

**Primary stack:** TanStack AI and AG-UI.

**Demonstrates:** AG-UI instrumentation, agent lifecycle, observability, execution replay and governance.

## Priority and build sequence

The strongest initial architectural coverage comes from Generative Analytics Studio, AI Solution Designer and Banking Operations Copilot:

1. **Generative Analytics Studio** establishes typed tools, AG-UI streaming and the approved component registry without CopilotKit.
2. **AI Solution Designer** adds bidirectional collaborative state and editable agent-generated interfaces.
3. **Banking Operations Copilot** adds business context, authorization policies, backend integrations, approvals and complete auditing.
4. **Agent Control Tower** then instruments the first three and compares their cross-cutting implementation choices.

The remaining applications extend those foundations into engineering review, incident response, durable orchestration and collaborative documents.

## Reference technology choices

| Area                       | Proposed technology                |
| -------------------------- | ---------------------------------- |
| Frontend                   | React, TypeScript and Vite/Rsbuild |
| Styling and components     | Tailwind CSS and shadcn/ui         |
| Local state                | Zustand                            |
| Server state               | TanStack Query                     |
| AI SDK and agent runtime   | TanStack AI                        |
| Agent/application protocol | AG-UI                              |
| Advanced collaboration     | CopilotKit, selectively            |
| Backend-for-frontend       | Node.js and TypeScript             |
| Persistence                | PostgreSQL                         |
| Tests                      | Vitest and Playwright              |
| Enterprise dependencies    | Mock APIs or MCP servers           |

## Capability ownership

The Solution Designer provides the clearest ownership example:

| Responsibility                   | Owner                               |
| -------------------------------- | ----------------------------------- |
| Model invocation and typed tools | TanStack AI                         |
| Streaming communication          | AG-UI                               |
| Diagram rendering                | React diagram components            |
| Diagram-local interactions       | Zustand or local React state        |
| Shared agent/UI working state    | CopilotKit when justified           |
| Persisted designs                | Node BFF and PostgreSQL             |
| Approval and review flows        | Server policy plus collaboration UI |

Persisted backend state remains the system of record. Neither the frontend nor the agent's transient working state should become authoritative by accident.

## Evaluation criteria

Every application should be evaluated against the same dimensions:

| Dimension                 | Question to prove                                                 |
| ------------------------- | ----------------------------------------------------------------- |
| Developer experience      | How much custom integration code is required?                     |
| Protocol interoperability | Can the frontend communicate with another AG-UI-compatible agent? |
| UI composition            | Can agents use only approved components?                          |
| State consistency         | What happens when the user and agent update the same data?        |
| Resilience                | What happens on disconnect, cancellation or retry?                |
| Security                  | Can a tool call bypass server-side permissions?                   |
| Human oversight           | Can users edit, reject and resume actions?                        |
| Observability             | Can a complete run be reconstructed?                              |

For applications that use CopilotKit, at least one equivalent workflow should also be implemented with TanStack AI and custom React state. The useful comparison is abstraction cost versus concrete benefit, not feature-list comparison.

## Required deliverables

Each application should ultimately include:

- A runnable application.
- A short architecture note.
- An automated test suite.
- A demo script explaining its technology choices.
- Evidence against the shared evaluation criteria.

## Decision the portfolio should enable

The project should provide enough working evidence to determine whether CopilotKit belongs as:

- a platform-wide dependency;
- an optional advanced collaboration capability; or
- an unnecessary layer because TanStack AI and custom React components are sufficient.

That decision should be based on implemented workflows and measured trade-offs.

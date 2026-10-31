# Architecture

## System overview

Agent UI Lab is an npm-workspaces monorepo. Each application owns its entry point and product-specific composition. Shared packages own reusable platform contracts and UI behavior.

```mermaid
flowchart TB
  subgraph Apps[React applications]
    Banking[Banking Copilot]
    Review[PR Review]
    Incident[Incident Commander]
    Designer[Solution Designer]
    Onboarding[Onboarding]
    Analytics[Analytics Studio]
    Documents[Document Studio]
    Tower[Control Tower]
  end

  Apps --> UI[packages/ui]
  Apps --> Client[packages/ai-client]
  Client --> Contracts[packages/ag-ui-contracts]
  Client --> Runtime[packages/agent-runtime]
  Runtime --> Tools[packages/agent-tools]
  Runtime --> Auth[packages/auth]
  Runtime --> Telemetry[packages/telemetry]
  Runtime --> Mocks[packages/mock-services]
  UI --> Collaboration[packages/agent-collaboration]
  Collaboration --> Contracts
  Telemetry --> Tower
```

## Repository boundaries

```text
agent-ui-lab/
├── apps/                 independently runnable products
├── packages/             reusable platform capabilities
└── tooling/              shared build and test configuration
```

Applications may depend on packages. Packages must not import application code. Domain-specific code should stay in its application until at least two consumers need the same abstraction.

## Runtime interaction

The intended production flow is:

```mermaid
sequenceDiagram
  participant U as User
  participant UI as React application
  participant BFF as Agent gateway
  participant A as TanStack AI runtime
  participant T as Typed tool
  participant S as System of record

  U->>UI: Start or revise task
  UI->>BFF: Prompt + explicit working context
  BFF->>A: Start run
  A-->>UI: AG-UI RUN_STARTED
  A->>T: Execute typed tool
  T->>S: Authorized read
  S-->>T: Result
  T-->>A: Structured output
  A-->>UI: TOOL_CALL / STATE_DELTA events
  A-->>UI: APPROVAL_REQUESTED
  U->>UI: Approve or reject
  UI->>BFF: Approval decision
  BFF->>T: Authorized write, if approved
  A-->>UI: RUN_FINISHED
```

The current implementation simulates this sequence deterministically in the browser. The shared event union already models the important lifecycle boundaries.

## State ownership

| State                   | Authoritative owner                 | Examples                                         |
| ----------------------- | ----------------------------------- | ------------------------------------------------ |
| Local interaction state | React application                   | Selection, panel state, canvas viewport          |
| Agent working state     | Agent run and collaboration adapter | Hypotheses, draft chart, proposed edits          |
| Server state            | BFF and database                    | Cases, documents, architecture models, approvals |
| Audit state             | Telemetry/event store               | Tool calls, decisions, state deltas, run outcome |

Rules:

1. A streamed state delta is a proposal or working-state update unless the server explicitly commits it.
2. User and agent edits carry revisions so conflicts can be detected.
3. Writes are re-authorized at the server tool boundary.
4. Approval UI never substitutes for server-side authorization.
5. Trace data contains identifiers and summaries, not secrets or unnecessary personal data.

## AG-UI boundary

`packages/ag-ui-contracts` owns the application's protocol-facing event types. UI components consume these events through `packages/ai-client`; they should not depend on provider-specific streaming formats.

The initial contract includes:

- `RUN_STARTED`
- `TOOL_CALL`
- `STATE_DELTA`
- `APPROVAL_REQUESTED`
- `RUN_FINISHED`

Provider adapters should normalize their native events into this union and preserve the run ID for correlation.

## Human approval

Approval is a resumable state transition, not a confirmation modal layered over an already executed action.

An approval request should contain:

- the proposed action;
- affected resources;
- a concise explanation;
- policy or permission requirements;
- expiry and idempotency information;
- the run and trace IDs.

Rejecting an action must be observable by the agent so it can revise or stop cleanly.

## CopilotKit integration rule

Use CopilotKit when a workflow needs durable shared working state, bidirectional UI/agent editing or advanced human-in-the-loop rendering. Do not mount a second chat runtime over the same conversation boundary.

Each interaction boundary should have one frontend agent client. CopilotKit-specific state and rendering events require dedicated interoperability tests before production use.

## Security model

- Frontend tools are presentation capabilities, not authority boundaries.
- Every server tool receives a principal and checks permissions.
- Tool input is validated before execution.
- Approval and authorization are separate checks.
- Sensitive tool results are minimized before becoming model context.
- Idempotency keys protect retried consequential actions.
- Audit events are append-only in the production design.

## Current and target architecture

| Capability    | Current prototype               | Target integration                        |
| ------------- | ------------------------------- | ----------------------------------------- |
| UI            | Shared React components and CSS | shadcn/ui and Tailwind design system      |
| Agent run     | Deterministic local simulation  | TanStack AI runtime through Node BFF      |
| Protocol      | Typed local event union         | AG-UI streaming transport                 |
| Collaboration | Revision-aware adapter contract | Selective CopilotKit integration          |
| Persistence   | In-memory component state       | PostgreSQL-backed domain stores           |
| Services      | Static demo fixtures            | Typed mock APIs, then real adapters       |
| Telemetry     | Span contract                   | Persisted traces and Control Tower replay |

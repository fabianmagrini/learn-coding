# Platform packages

## Dependency direction

Shared packages expose narrow contracts. Applications compose them but do not reach into package internals.

```text
apps
 ├─> ui
 ├─> ai-client ─> ag-ui-contracts
 └─> agent-runtime ─> agent-tools
                    ├> auth
                    ├> telemetry
                    └> mock-services

ui ─> agent-collaboration ─> ag-ui-contracts
```

## `@agent-ui/ui`

Owns the shared visual language and reusable application surfaces. It currently exports the portfolio application, standalone demo selection and Solution Designer workspace.

Target responsibilities include:

- shadcn/ui-based primitives;
- Tailwind design tokens;
- agent activity and approval components;
- controlled generative UI registry;
- accessible loading, error and interruption states.

It must not own authorization or execute consequential tools.

## `@agent-ui/ai-client`

Provides React-facing hooks for agent execution and event consumption. The initial `useAgentRun` hook stores normalized events and exposes run state.

Future adapters should add:

- streaming connection lifecycle;
- cancellation and retry;
- reconnection from the last event ID;
- approval continuation;
- explicit error categories.

## `@agent-ui/agent-collaboration`

Owns shared user/agent working-state coordination. The initial contract applies state deltas with a monotonic revision and records whether the user or agent made the latest update.

This is the seam for selective CopilotKit integration. Provider-specific types should remain behind the package boundary.

## `@agent-ui/ag-ui-contracts`

Defines normalized protocol events shared by clients, runtimes, tests and observability.

Contract tests should verify:

- schema compatibility;
- ordering and run correlation;
- resumability after approval;
- cancellation and terminal events;
- unknown-event handling;
- provider adapter interoperability.

## `@agent-ui/agent-runtime`

Owns agent-loop orchestration and event emission. The current async generator is deterministic; the target implementation wraps TanStack AI and emits normalized AG-UI events.

It should depend on abstract model and tool interfaces rather than application UI.

## `@agent-ui/agent-tools`

Defines typed tool metadata and execution functions. Production additions should include runtime input validation, authorization context, idempotency and structured errors.

Tool definitions should be reusable by the runtime and test harness without importing React.

## `@agent-ui/auth`

Defines principals, permissions and policy checks. The first permission set covers reading agents, executing runs and approving actions.

Authentication belongs at the gateway boundary; this package owns authorization decisions after identity is known.

## `@agent-ui/telemetry`

Defines trace and span records used to reconstruct runs. Production telemetry should correlate agent runs, protocol events, model calls, tools, approvals and resulting state changes.

The Control Tower is a consumer of this package, not its owner.

## `@agent-ui/mock-services`

Provides deterministic substitutes for enterprise APIs. Mocks should model realistic latency, failures, authorization responses and idempotent writes so resilience behavior can be demonstrated locally.

Fixtures should avoid real personal or confidential data.

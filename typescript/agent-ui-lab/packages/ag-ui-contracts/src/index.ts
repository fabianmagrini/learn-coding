export type AgentEvent =
  | { type: 'RUN_STARTED'; runId: string; agent: string }
  | { type: 'TOOL_CALL'; runId: string; tool: string; input: unknown }
  | { type: 'STATE_DELTA'; runId: string; path: string; value: unknown }
  | {
      type: 'APPROVAL_REQUESTED'
      runId: string
      action: string
      payload: unknown
    }
  | {
      type: 'RUN_FINISHED'
      runId: string
      outcome: 'success' | 'failed' | 'cancelled'
    }

export const isTerminalEvent = (event: AgentEvent) =>
  event.type === 'RUN_FINISHED'

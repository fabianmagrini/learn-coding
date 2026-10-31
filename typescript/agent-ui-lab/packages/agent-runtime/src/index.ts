import type { AgentEvent } from '@agent-ui/ag-ui-contracts'
export async function* runMockAgent(
  agent: string,
  tool: string,
): AsyncGenerator<AgentEvent> {
  const runId = crypto.randomUUID()
  yield { type: 'RUN_STARTED', runId, agent }
  yield { type: 'TOOL_CALL', runId, tool, input: {} }
  yield { type: 'RUN_FINISHED', runId, outcome: 'success' }
}

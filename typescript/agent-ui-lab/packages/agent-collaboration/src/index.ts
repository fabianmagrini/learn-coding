import type { AgentEvent } from '@agent-ui/ag-ui-contracts'
export type SharedState<T> = {
  revision: number
  value: T
  updatedBy: 'user' | 'agent'
}
export const applyStateDelta = <T>(
  state: SharedState<T>,
  event: AgentEvent,
): SharedState<T> =>
  event.type === 'STATE_DELTA'
    ? {
        revision: state.revision + 1,
        value: event.value as T,
        updatedBy: 'agent',
      }
    : state

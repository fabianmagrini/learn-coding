import { useCallback, useState } from 'react'
import type { AgentEvent } from '@agent-ui/ag-ui-contracts'

export function useAgentRun() {
  const [events, setEvents] = useState<AgentEvent[]>([])
  const append = useCallback(
    (event: AgentEvent) => setEvents((current) => [...current, event]),
    [],
  )
  const reset = useCallback(() => setEvents([]), [])
  return {
    events,
    append,
    reset,
    running: events.at(-1)?.type !== 'RUN_FINISHED' && events.length > 0,
  }
}

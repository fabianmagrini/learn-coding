export type TraceSpan = {
  id: string
  name: string
  startedAt: number
  endedAt?: number
  attributes: Record<string, string | number | boolean>
}
export const startSpan = (
  name: string,
  attributes: TraceSpan['attributes'] = {},
): TraceSpan => ({
  id: crypto.randomUUID(),
  name,
  startedAt: Date.now(),
  attributes,
})

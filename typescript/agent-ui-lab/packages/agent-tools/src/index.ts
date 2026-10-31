export type ToolDefinition<TInput, TOutput> = {
  name: string
  description: string
  execute: (input: TInput) => Promise<TOutput>
}
export const defineTool = <TInput, TOutput>(
  tool: ToolDefinition<TInput, TOutput>,
) => tool

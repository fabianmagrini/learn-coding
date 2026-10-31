export const delay = (milliseconds = 500) =>
  new Promise<void>((resolve) => setTimeout(resolve, milliseconds))
export async function mockResponse<T>(value: T, milliseconds = 500) {
  await delay(milliseconds)
  return structuredClone(value)
}

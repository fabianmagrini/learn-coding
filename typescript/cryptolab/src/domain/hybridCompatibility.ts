import type { NegotiationPolicy } from "./hybridNegotiation";

type Group = "hybrid" | "classical";

/** Synthetic capability model. Hybrid is preferred whenever both peers support it. */
export function planHybridConnection(
  client: readonly Group[],
  server: readonly Group[],
  policy: NegotiationPolicy,
) {
  if (client.includes("hybrid") && server.includes("hybrid")) return "Hybrid";
  if (!client.includes("classical") || !server.includes("classical"))
    return "Blocked: no shared group";
  if (policy === "hybrid-required") return "Blocked: hybrid required";
  return "Classical fallback";
}

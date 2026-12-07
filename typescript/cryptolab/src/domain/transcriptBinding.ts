import { toHex } from "./encoding";
import { deriveHkdf } from "./hkdf";

const alice = ["Client: ready", "Server: confirmed"] as const;
const scenarios = {
  identical: alice,
  edited: [alice[0], "Server: pending"],
  reordered: [alice[1], alice[0]],
} as const;

export type TranscriptScenario = keyof typeof scenarios;

export function transcriptPair(scenario: TranscriptScenario) {
  return { alice, bob: scenarios[scenario] };
}

export async function compareTranscriptKeys(scenario: TranscriptScenario) {
  const encoder = new TextEncoder();
  const fixture = new Uint8Array(64).fill(0x42);
  const derive = async (messages: readonly string[]) => {
    const transcriptHash = await crypto.subtle.digest(
      "SHA-256",
      encoder.encode(JSON.stringify(messages)),
    );
    const info = encoder.encode(
      `cryptolab/transcript/demo/v1:${toHex(new Uint8Array(transcriptHash))}`,
    );
    return toHex(
      new Uint8Array(await deriveHkdf(fixture, new Uint8Array(), info, 256)),
    );
  };
  const pair = transcriptPair(scenario);
  const [aliceOutput, bobOutput] = await Promise.all([
    derive(pair.alice),
    derive(pair.bob),
  ]);
  return aliceOutput === bobOutput;
}

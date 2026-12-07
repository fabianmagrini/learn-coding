type Format = "v1" | "v2";
export type Reader = "legacy" | "dual" | "current";

export const migrationPhases = [
  {
    id: "baseline",
    label: "Baseline",
    historical: ["v1"],
    writes: ["v1"],
    guidance: "Inventory which clients can only read v1.",
  },
  {
    id: "readers",
    label: "Deploy dual readers",
    historical: ["v1"],
    writes: ["v1"],
    guidance:
      "Upgrade readers first. Dual readers can use v1 while writers still produce v1.",
  },
  {
    id: "bridge",
    label: "Dual-write bridge",
    historical: ["v1"],
    writes: ["v1", "v2"],
    guidance:
      "Write both representations of each new record. Keep them consistent and verify both before relying on the bridge.",
  },
  {
    id: "cutover",
    label: "Verified cutover",
    historical: ["v2"],
    writes: ["v2"],
    guidance:
      "This snapshot assumes historical records were backfilled and verified and legacy readers were retired before v2-only writes. Rehearse rollback before cutover.",
  },
] as const satisfies readonly {
  id: string;
  label: string;
  historical: readonly Format[];
  writes: readonly Format[];
  guidance: string;
}[];

const readable: Record<Reader, readonly Format[]> = {
  legacy: ["v1"],
  dual: ["v2", "v1"],
  current: ["v2"],
};

export function chooseReadableFormat(
  reader: Reader,
  copies: readonly Format[],
) {
  return readable[reader].find((version) => copies.includes(version));
}

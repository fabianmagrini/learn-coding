import { sha256Text } from "./hash";

export type PathScenario = "original" | "changed-leaf" | "changed-sibling";

/** A fixed four-leaf model using public labels, not actual signing keys. */
export async function compareToyRoot(scenario: PathScenario) {
  const leaf = (label: string) => sha256Text(`leaf:${label}`);
  const parent = (left: string, right: string) =>
    sha256Text(`node:${left}${right}`);
  const [a, b, c, d] = await Promise.all(["A", "B", "C", "D"].map(leaf));
  const right = await parent(c, d);
  const trusted = await parent(await parent(a, b), right);
  const candidate = scenario === "changed-leaf" ? await leaf("A edited") : a;
  const sibling = scenario === "changed-sibling" ? await leaf("B edited") : b;
  const reconstructed = await parent(await parent(candidate, sibling), right);
  return reconstructed === trusted;
}

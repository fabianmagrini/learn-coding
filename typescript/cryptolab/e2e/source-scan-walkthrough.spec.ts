import { expect, test } from "@playwright/test";

test("traces cryptographic call sites back to the synthetic source", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  const walkthrough = page.getByRole("region", {
    name: "Trace algorithms to source code",
  });
  const source = walkthrough.getByRole("list", {
    name: "Synthetic source lines",
  });
  const findings = walkthrough.getByRole("list", { name: "Source findings" });

  await expect(source.getByRole("listitem").nth(5)).toContainText(
    'createHash("sha256")',
  );
  await expect(findings).toHaveCount(0);
  await walkthrough
    .getByRole("button", { name: "Scan example source" })
    .press("Enter");
  await expect(walkthrough.getByRole("status")).toContainText(
    "2 hard-coded algorithm arguments and 1 unresolved call site",
  );
  await expect(findings.getByRole("listitem")).toHaveText([
    "Line 6 · createHash · Literal: sha256",
    "Line 7 · createCipheriv · Literal: aes-256-gcm",
    "Line 9 · createHash · Unresolved identifier: selectedDigest",
  ]);
});

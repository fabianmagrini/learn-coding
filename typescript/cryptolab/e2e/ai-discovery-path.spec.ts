import { expect, test } from "@playwright/test";

test("opens the AI and discovery evidence workflow from the overview", async ({
  page,
}) => {
  await page.goto("/");
  const path = page.getByRole("region", {
    name: "AI and discovery learning path",
  });
  await expect(path.getByText(/About 30 minutes/)).toBeVisible();

  for (const [label, destination, heading] of [
    [
      "Trace a cryptographic finding to source code",
      "/labs/discovery#source-scan-walkthrough",
      "Trace algorithms to source code",
    ],
    [
      "Generate and inspect the evidence in a CBOM",
      "/labs/discovery#cbom-inspector",
      "Generate and inspect a CycloneDX CBOM",
    ],
    [
      "Check AI draft claims against the document",
      "/labs/ai#draft-evidence-review",
      "Check an AI draft against evidence",
    ],
    [
      "Review evidence from an untrusted source",
      "/labs/ai#untrusted-source-review",
      "Review an untrusted source",
    ],
    [
      "Test a proposal and trace its approval",
      "/labs/ai#verify-tls-proposal",
      "Verify a proposed change",
    ],
  ]) {
    await path.getByRole("link", { name: label }).press("Enter");
    await expect(page).toHaveURL(new RegExp(`${destination}$`));
    await expect(
      page.getByRole("heading", { name: heading, exact: true }),
    ).toBeInViewport();
    await page.goBack();
  }
});

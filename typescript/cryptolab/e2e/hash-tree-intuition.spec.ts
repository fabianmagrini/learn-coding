import { expect, test } from "@playwright/test";

test("reconstructs a toy root and rejects changed leaf and sibling data", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  await page.getByText("Open guided SLH-DSA lesson", { exact: true }).click();
  const exercise = page.getByRole("region", {
    name: "Trace a hash-tree authentication path",
  });
  const verify = exercise.getByRole("button", { name: "Reconstruct the root" });
  const result = exercise.getByRole("status");
  await verify.click();
  await expect(result).toHaveText(
    "The reconstructed root matches the trusted root.",
  );
  for (const label of ["Changed leaf", "Changed sibling"]) {
    await exercise.getByLabel(label).check();
    await expect(result).toBeEmpty();
    await verify.click();
    await expect(result).toHaveText(
      "The reconstructed root differs. Reject this path.",
    );
  }
});

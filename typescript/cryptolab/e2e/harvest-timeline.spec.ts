import { expect, test } from "@playwright/test";

test("compares the recorded session's confidentiality window with hypothetical capability", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const timeline = page.getByRole("region", {
    name: "Harvest now, decrypt later",
  });
  const result = timeline.getByRole("status");
  const rows = timeline.getByRole("table").getByRole("row");

  await expect(rows.nth(2)).toContainText(
    "New sessions switch to upgraded protection",
  );
  await expect(rows.nth(3)).toContainText(
    "Hypothetical decryption capability arrives",
  );
  await expect(result).toContainText("4 years after capability arrives");

  await timeline.getByLabel("Confidentiality required for").selectOption("8");
  await expect(result).toContainText(
    "has ended by the time capability arrives",
  );

  await timeline
    .getByLabel("Hypothetical capability arrives in")
    .selectOption("14");
  await expect(rows.nth(3)).toContainText("Confidentiality requirement ends");
  await expect(rows.nth(4)).toContainText(
    "Hypothetical decryption capability arrives",
  );
  await expect(result).toContainText("has ended");
});

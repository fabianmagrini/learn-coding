import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("promotes confirmed evidence and exports the resulting migration priorities", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  const exercise = page.getByRole("region", {
    name: "Prioritize a migration backlog",
  });
  const ranked = exercise.getByRole("list", { name: "Ranked migration items" });
  const verification = exercise.getByRole("list", {
    name: "Verification items",
  });

  await expect(ranked.getByRole("listitem").first()).toContainText(
    "Document gateway",
  );
  await expect(ranked.getByRole("listitem").first()).toContainText(
    "Margin: -2 years",
  );
  await expect(verification).toContainText("Casework service");
  await expect(ranked).not.toContainText("Casework service");

  await exercise.getByLabel("Backlog threat horizon").selectOption("14");
  await expect(ranked.getByRole("listitem").first()).toContainText(
    "Margin: 0 years",
  );
  await exercise
    .getByRole("checkbox", { name: /runtime confirmation for Casework/ })
    .check();
  await expect(exercise.getByRole("status")).toContainText(
    "3 items ranked for migration",
  );
  await expect(ranked.getByRole("listitem").first()).toContainText(
    "Casework service",
  );
  await expect(verification).toHaveCount(0);

  const downloadEvent = page.waitForEvent("download");
  await exercise
    .getByRole("link", { name: "Download example backlog" })
    .click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe(
    "cryptolab-example-migration-backlog.json",
  );
  const plan = JSON.parse(await readFile(await download.path(), "utf8"));
  expect(plan).toMatchObject({
    provenance: "illustrative",
    horizonYears: 14,
    verification: [],
    migration: [
      {
        service: "Casework service",
        owner: "Casework team",
        marginYears: -3,
        exitCheck: expect.any(String),
      },
      { service: "Document gateway", marginYears: 0 },
      { service: "Archive exchange", marginYears: 4 },
    ],
  });
});

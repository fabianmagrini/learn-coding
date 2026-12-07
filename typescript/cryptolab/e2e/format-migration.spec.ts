import { expect, test } from "@playwright/test";

test("compares historical and new records during dual write and cutover", async ({
  page,
}) => {
  await page.goto("/labs/agility");
  const exercise = page.getByRole("region", {
    name: "Migrate without breaking readers",
  });
  const cells = (reader: string) =>
    exercise
      .getByRole("row")
      .filter({
        has: page.getByRole("rowheader", { name: reader, exact: true }),
      })
      .getByRole("cell");
  await exercise.getByLabel("Deploy dual readers").check();
  await expect(cells("Dual reader")).toHaveText(["v1", "v1"]);
  await exercise.getByLabel("Dual-write bridge").check();
  await expect(cells("Legacy reader")).toHaveText(["v1", "v1"]);
  await expect(cells("Dual reader")).toHaveText(["v1", "v2"]);
  await expect(cells("v2-only reader")).toHaveText(["Unreadable", "v2"]);
  await exercise.getByLabel("Verified cutover").check();
  await expect(cells("v2-only reader")).toHaveText(["v2", "v2"]);
  await expect(cells("Legacy reader")).toHaveText(["Unreadable", "Unreadable"]);
  await expect(exercise.getByRole("status")).toContainText(
    "backfilled and verified",
  );
});

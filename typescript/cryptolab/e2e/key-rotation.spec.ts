import { expect, test } from "@playwright/test";

test("uses record key IDs after rotation and changes formats independently", async ({
  page,
}) => {
  await page.goto("/labs/agility");
  const exercise = page.getByRole("region", {
    name: "Rotate keys and read versioned records",
  });
  const write = exercise.getByRole("button", { name: "Write sample record" });
  await write.click();
  await exercise.getByRole("button", { name: "Rotate writer key" }).click();
  await write.click();
  await exercise.getByRole("checkbox", { name: "Write format v2" }).check();
  await write.click();
  for (const [index, version, key] of [
    [1, "v1", "K1"],
    [2, "v1", "K2"],
    [3, "v2", "K2"],
  ]) {
    const row = exercise.getByRole("row", {
      name: new RegExp(`Record ${index}`),
    });
    await expect(row.getByRole("cell")).toHaveText([
      String(version),
      String(key),
      "Readable in this model",
    ]);
  }
  await exercise
    .getByRole("checkbox", {
      name: "Simulate a reader retaining only the active key",
    })
    .check();
  await expect(exercise.getByRole("row", { name: /Record 1/ })).toContainText(
    "Key unavailable",
  );
  await expect(exercise.getByRole("row", { name: /Record 3/ })).toContainText(
    "Readable in this model",
  );
  await exercise
    .getByRole("button", { name: "Reset rotation exercise" })
    .click();
  await expect(exercise.getByRole("status")).toContainText(
    "Records written: 0.",
  );
});

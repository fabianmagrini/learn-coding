import { expect, test } from "@playwright/test";

test("updates artifact sizes independently and excludes an already trusted key", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  await page
    .getByRole("navigation", { name: "Lesson sections" })
    .getByRole("button", { name: /Continue/ })
    .click();
  const exercise = page.getByRole("region", {
    name: "Compare post-quantum artifact sizes",
  });
  const subtotal = exercise.getByRole("status");
  await expect(subtotal).toContainText("7533 bytes");
  await exercise
    .getByLabel("Signing parameter set")
    .selectOption({ label: "SLH-DSA-SHA2-128f" });
  await expect(subtotal).toContainText("19392 bytes");
  await exercise.getByLabel("Include verification key bytes").uncheck();
  await expect(subtotal).toContainText("19360 bytes");
  await exercise
    .getByLabel("Key establishment parameter set")
    .selectOption({ label: "ML-KEM-512" });
  await expect(subtotal).toContainText("18656 bytes");
});

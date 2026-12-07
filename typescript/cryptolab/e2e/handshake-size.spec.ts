import { expect, test } from "@playwright/test";

test("changes authentication bytes while preserving the hybrid share delta", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const view = page.getByRole("region", {
    name: "Compare handshake payload sizes",
  });
  const subtotal = view
    .getByRole("row")
    .filter({ hasText: "Selected payload subtotal" });
  await expect(subtotal.getByRole("cell")).toHaveText(["1936", "4208"]);
  const delta = view.getByRole("status");
  await expect(delta).toContainText("2272 bytes");
  await view.getByLabel("Larger example").check();
  await expect(subtotal.getByRole("cell")).toHaveText(["7664", "9936"]);
  await expect(delta).toContainText("2272 bytes");
});

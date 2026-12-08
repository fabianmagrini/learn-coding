import { expect, test } from "@playwright/test";

test("compares final measurement with and without intermediate measurement", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const primer = page.getByRole("region", { name: "Quantum computing primer" });
  const result = primer.getByRole("status");

  const first = primer.getByRole("radio", {
    name: "One Hadamard, then measure",
  });
  await expect(first).toBeChecked();
  await expect(result).toContainText("0: 50%. 1: 50%.");
  await first.focus();
  await first.press("ArrowDown");
  await expect(
    primer.getByRole("radio", { name: "Two Hadamards, then measure" }),
  ).toBeChecked();
  await expect(result).toContainText("0: 100%. 1: 0%.");

  const middle = primer.getByRole("radio", { name: /Measure between/ });
  await middle.check();
  await expect(result).toContainText("0: 50%. 1: 50%.");
  await expect(result).toContainText(
    "first measurement leaves a definite 0 or 1",
  );
  await primer
    .getByText("Check your understanding", { exact: true })
    .press("Enter");
  await expect(
    primer.getByText(/both amplitudes enter the second gate/),
  ).toBeVisible();
});

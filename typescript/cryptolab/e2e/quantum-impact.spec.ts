import { expect, test } from "@playwright/test";

test("distinguishes symmetric key search from public-key migration", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const comparison = page.getByRole("region", {
    name: "Compare symmetric and asymmetric impact",
  });
  const feedback = comparison.getByRole("status");
  const cipherOnly = comparison.getByRole("radio", {
    name: "Change only the AES key size.",
  });

  await expect(
    comparison.getByText(/Grover speeds up generic key search/),
  ).toBeVisible();
  await expect(comparison.getByText(/Factoring undermines RSA/)).toBeVisible();
  await cipherOnly.focus();
  await cipherOnly.press("Space");
  await expect(feedback).toContainText("A larger AES key does not repair");
  await cipherOnly.press("ArrowDown");
  await expect(feedback).toContainText("The RSA signature path still depends");
  await comparison
    .getByRole("radio", { name: /Plan migrations for ECDH and RSA/ })
    .check();
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText(
    "evaluates the symmetric cipher under its own requirements",
  );
});

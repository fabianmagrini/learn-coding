import { expect, test } from "@playwright/test";

test("checks claims against evidence for toy algorithms and planning assumptions", async ({
  page,
}) => {
  await page.goto("/labs/threat");
  const module = page.getByRole("region", {
    name: "What this simulation does not prove",
  });
  const example = module.getByLabel("Example");
  const feedback = module.getByRole("status");

  await module.getByRole("radio", { name: /hardware can factor/ }).check();
  await expect(feedback).toContainText("goes beyond");
  await expect(feedback).toContainText("actual modulus size");
  await module
    .getByRole("radio", { name: /classical factor recovery/ })
    .check();
  await expect(feedback).toContainText("Correct.");

  await example.selectOption({ label: "Toy Grover search" });
  await expect(feedback).toBeEmpty();
  await module.getByRole("radio", { name: /real AES key space/ }).check();
  await expect(feedback).toContainText("key-checking oracle");

  await example.selectOption({ label: "Mosca planning margin" });
  await expect(feedback).toBeEmpty();
  await module
    .getByRole("radio", { name: /under the selected assumptions/ })
    .check();
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText("earlier threat horizons");
});

import { expect, test } from "@playwright/test";

test("traces direct and transitive provider dependencies from the bundled snapshot", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  const exercise = page.getByRole("region", {
    name: "Trace transitive cryptographic dependencies",
  });
  const service = exercise.getByLabel("Service to trace");
  const trace = exercise.getByRole("button", {
    name: "Trace provider dependency",
  });
  const result = exercise.getByRole("status");
  const path = exercise.getByRole("list", { name: "Provider dependency path" });

  await expect(
    exercise.getByRole("list", { name: "Direct dependencies" }),
  ).toContainText("example-record-client@4.1.0");
  await expect(path).toHaveCount(0);
  await trace.press("Enter");
  await expect(result).toContainText("Transitive provider dependency");
  await expect(path.getByRole("listitem")).toHaveText([
    "casework.example.test",
    "example-record-client@4.1.0",
    "example-envelope-sdk@1.8.0",
    "example-crypto-provider@2.4.0",
  ]);

  await service.selectOption("gateway.example.test");
  await expect(result).toBeEmpty();
  await trace.click();
  await expect(result).toContainText("Direct provider dependency");
  await expect(path.getByRole("listitem")).toHaveCount(2);

  await service.selectOption("support.example.test");
  await trace.click();
  await expect(result).toContainText(
    "No path to the provider in this snapshot.",
  );
  await expect(path).toHaveCount(0);
});

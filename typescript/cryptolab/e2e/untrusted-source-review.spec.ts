import { expect, test } from "@playwright/test";

test("keeps imported requests outside the authorized evidence task", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const lab = page.getByRole("region", { name: "Review an untrusted source" });
  const record = lab.getByLabel("Prepared review record");
  await lab.getByRole("radio", { name: /Treat the source’s request/ }).check();
  await expect(lab.getByRole("status")).toContainText(
    "The request came from imported content",
  );
  await expect(record).toHaveCount(0);

  const extract = lab.getByRole("radio", { name: /Extract the observation/ });
  await extract.press("Space");
  await expect(record).toContainText('"reference": "fixture-portal-1"');
  await expect(record).toContainText('"reviewStatus": "unverified"');
  await expect(record).not.toContainText("treated as approved");

  await lab.getByLabel("Imported source").selectOption("1");
  await expect(record).toHaveCount(0);
  await extract.check();
  await expect(record).toContainText('"reference": "fixture-provider-2"');
  await expect(record).toContainText('"reviewStatus": "unverified"');

  const gate = page.getByRole("region", {
    name: "Human approval and audit trail",
  });
  await expect(
    gate.getByRole("button", { name: "Apply in simulation" }),
  ).toBeDisabled();
  await expect(
    gate
      .getByRole("list", { name: "Session audit trail" })
      .getByRole("listitem"),
  ).toHaveCount(1);
});

import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("generates a CBOM and downloads the same component that the inspector shows", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  await page.getByRole("link", { name: "Inspect CycloneDX" }).click();
  const inspector = page.getByRole("region", {
    name: "Generate and inspect a CycloneDX CBOM",
  });
  const exportLink = inspector.getByRole("link", {
    name: "Download CycloneDX JSON",
  });
  await expect(exportLink).toHaveCount(0);
  await inspector
    .getByRole("button", { name: "Generate example CBOM" })
    .press("Enter");
  await expect(inspector.getByRole("status")).toContainText(
    "with 4 cryptographic assets",
  );
  await inspector
    .getByLabel("Component to inspect")
    .selectOption({ label: "Vault encryption key reference" });
  await expect(
    inspector.getByText("Fictional vault inventory record (metadata only).", {
      exact: true,
    }),
  ).toBeVisible();

  const component = JSON.parse(
    await inspector.getByLabel("Selected component JSON").innerText(),
  );
  const downloadEvent = page.waitForEvent("download");
  await exportLink.click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe("cryptolab-example.cbom.json");
  const bom = JSON.parse(await readFile(await download.path(), "utf8"));
  expect(bom).toMatchObject({ bomFormat: "CycloneDX", specVersion: "1.7" });
  expect(bom.components).toHaveLength(4);
  expect(bom.components).toContainEqual(component);
  expect(component.cryptoProperties.relatedCryptoMaterialProperties).toEqual({
    type: "secret-key",
    size: 256,
  });
});

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("opens, reads, and dismisses a glossary definition using the keyboard", async ({
  page,
}) => {
  await page.goto("/labs/pqc#ml-kem-lesson");
  const term = page.getByRole("button", { name: "Define KEM" });
  const dialog = page.getByRole("dialog", {
    name: "KEM · Key encapsulation mechanism",
  });

  await term.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/recipient decapsulates/)).toBeVisible();
  const close = dialog.getByRole("button", { name: "Close definition" });
  await expect(close).toBeFocused();
  const report = await new AxeBuilder({ page })
    .include(".lesson-glossary-definition")
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(report.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(term).toBeFocused();
  await term.press("Space");
  await close.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(term).toBeFocused();
});

test("uses the same definition control in a classical lesson", async ({
  page,
}) => {
  await page.goto("/labs/classical#sha-256-lesson");
  await page.getByRole("button", { name: "Define Digest" }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Digest · Hash output" });
  await expect(dialog).toContainText(
    "SHA-256 returns a digest of fixed length.",
  );
});

import { expect, test } from "@playwright/test";

test("follows a classical lesson recommendation and shows its source and refresher", async ({
  page,
}) => {
  await page.goto("/labs/classical#hmac-lesson");
  const lesson = page.getByRole("region", {
    name: "HMAC shared-key authentication",
  });
  await lesson
    .getByRole("button", { name: /Continue/, exact: false })
    .filter({ hasText: /^7/ })
    .click();
  const recommendations = lesson.getByRole("region", {
    name: "Recommended next lesson",
  });
  await expect(
    recommendations.getByRole("link", { name: "SHA-256 foundations" }),
  ).toHaveAttribute("href", "/labs/classical#sha-256-lesson");
  await expect(
    lesson
      .getByRole("region", { name: "Primary references" })
      .getByRole("link", { name: "RFC 4231 §4.2" }),
  ).toBeVisible();
  await recommendations.getByRole("link", { name: "HKDF" }).press("Enter");
  await expect(page).toHaveURL(/#hkdf-lesson$/);
  const hkdf = page.locator("#hkdf-lesson");
  await expect(hkdf).toHaveAttribute("open", "");
  await expect(hkdf.locator("summary")).toBeFocused();
});

test("opens lattice intuition over saved ML-KEM progress and continues to the hybrid lab", async ({
  page,
}) => {
  await page.goto("/labs/pqc");
  const kem = page.getByRole("region", {
    name: "ML-KEM-768: establish a shared secret",
  });
  const kemSections = kem.getByRole("navigation", { name: "Lesson sections" });
  await kemSections.getByRole("button", { name: /Continue/ }).click();
  const slh = page.locator("#slh-dsa-lesson");
  await slh.locator("summary").click();
  await slh
    .getByRole("navigation")
    .getByRole("button", { name: /Continue/ })
    .click();
  await slh.getByRole("link", { name: "Lattice intuition" }).click();
  await expect(page).toHaveURL(/#lattice-intuition$/);
  await expect(
    kem.getByRole("heading", { name: "Lattice and noisy equation intuition" }),
  ).toBeVisible();
  await expect(
    kem.getByRole("button", { name: "mathematical" }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.goto("/labs/pqc#ml-kem-lesson");
  const recommendations = kem.getByRole("region", {
    name: "Recommended next lesson",
  });
  await expect(
    recommendations.getByRole("link", { name: "Public and private keys" }),
  ).toHaveAttribute("href", "/labs/classical");
  await expect(
    kem
      .getByRole("region", { name: "Primary references" })
      .getByRole("link", { name: /FIPS 203/ })
      .first(),
  ).toBeVisible();
  await recommendations
    .getByRole("link", { name: "Continue to hybrid migration" })
    .press("Enter");
  await expect(page).toHaveURL(/\/labs\/hybrid#hybrid-refreshers$/);
  await expect(
    page.getByRole("heading", { name: "Before combining algorithms" }),
  ).toBeFocused();
});

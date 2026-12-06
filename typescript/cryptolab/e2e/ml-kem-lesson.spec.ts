import { expect, test } from "@playwright/test";

test("completes and resumes the ML-KEM learning journey", async ({ page }) => {
  await page.goto("/labs/pqc");
  await expect(
    page.getByRole("heading", { name: /ML-KEM-768: establish/i }),
  ).toBeVisible();

  const sections = page.getByRole("navigation", { name: "Lesson sections" });
  await sections.getByRole("button", { name: /Predict/ }).click();
  await expect(page.getByText("0% complete")).toBeVisible();
  await page.getByRole("button", { name: "Previous" }).click();
  await page.getByRole("button", { name: "Mark complete & continue" }).click();
  await expect(page.getByText("14% complete")).toBeVisible();
  await page.getByLabel("ML-KEM ciphertext").check();
  await expect(page.getByText("Correct prediction")).toBeVisible();

  await sections.getByRole("button", { name: /Run/ }).click();
  await page.getByRole("button", { name: "Run real ML-KEM-768" }).click();
  await expect(page.getByText(/Real execution passed/)).toBeVisible();

  await sections.getByRole("button", { name: /Inspect/ }).click();
  await page.getByText("Shared secret", { exact: true }).click();
  await expect(
    page.getByText(/Secret bytes never enter browser state/),
  ).toBeVisible();

  await sections.getByRole("button", { name: /Challenge/ }).click();
  await page.getByRole("button", { name: /Modify the ciphertext/ }).click();
  await page.getByRole("button", { name: "Run safe challenge" }).click();
  await expect(page.getByText("MATHEMATICAL FAILURE")).toBeVisible();

  await sections.getByRole("button", { name: /Check/ }).click();
  for (const answer of [
    "ML-KEM ciphertext",
    "Shared key material",
    "No, authentication is separate",
    "One local provider measurement",
    "Treat confirmation or decryption failure as a protocol failure",
  ])
    await page.getByLabel(answer).check();
  await expect(page.getByText("5 / 5 correct")).toBeVisible();

  await sections.getByRole("button", { name: /Continue/ }).click();
  await expect(page.getByText("Lesson knowledge check complete")).toBeVisible();
  const exportLink = page.getByRole("link", { name: "Export lesson progress" });
  const dataUrl = await exportLink.getAttribute("href");
  expect(dataUrl).toMatch(/^data:application\/json/);
  const exported = JSON.parse(decodeURIComponent(dataUrl!.split(",")[1]));
  expect(exported).toMatchObject({
    schemaVersion: 1,
    currentSectionId: "continue",
  });
  expect(Object.keys(exported).sort()).toEqual([
    "completedActivityIds",
    "currentSectionId",
    "knowledgeChecks",
    "lessonId",
    "predictions",
    "schemaVersion",
    "updatedAt",
  ]);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Continue", level: 2 }),
  ).toBeVisible();
  await expect(page.getByText("Lesson knowledge check complete")).toBeVisible();
  await page.getByRole("button", { name: "Reset progress" }).click();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Learn", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("0% complete")).toBeVisible();
});

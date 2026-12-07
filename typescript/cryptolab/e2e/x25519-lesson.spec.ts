import { expect, test } from "@playwright/test";

test("runs X25519 in the browser and distinguishes agreement from authentication", async ({
  page,
}) => {
  await page.goto("/labs/classical");
  const open = page.getByText("Open guided X25519 lesson", { exact: true });
  await open.click();
  const lesson = page.getByRole("region", { name: "X25519 key agreement" });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await sections.getByRole("button", { name: /Predict/ }).click();
  await lesson.getByLabel("Alice’s private key and Bob’s public key").check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson.getByRole("button", { name: "Run X25519 agreement" }).click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Agreement and derivation checks ran.",
  );
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.locator("code")).toHaveText([
    /^[a-f0-9]{64}$/,
    /^[a-f0-9]{64}$/,
    "32 bytes",
  ]);
  await expect(lesson.getByText("Shared material: matches.")).toBeVisible();
  await expect(lesson.getByText("HKDF outputs: match.")).toBeVisible();
  await sections.getByRole("button", { name: /Challenge/ }).click();
  await lesson.getByRole("button", { name: "Compare a fresh key" }).click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Fresh Alice key: shared material differs.",
  );
  await sections.getByRole("button", { name: /Check/ }).click();
  await lesson
    .getByLabel(
      "The computations agree; peer identity still needs verification",
    )
    .check();
  await lesson
    .getByLabel("Use the protocol’s KDF to derive purpose-specific keys")
    .check();
  await page.reload();
  await open.click();
  await expect(
    lesson.getByLabel("Use the protocol’s KDF to derive purpose-specific keys"),
  ).toBeChecked();
});

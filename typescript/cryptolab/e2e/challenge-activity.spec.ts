import { expect, test } from "@playwright/test";

test("gates a provider-backed challenge on evidence and clears it for a fresh run", async ({
  page,
}) => {
  await page.goto("/labs/classical#sha-256-lesson");
  const lesson = page.getByRole("region", { name: "SHA-256 foundations" });
  const navigation = lesson.getByRole("navigation", {
    name: "Lesson sections",
  });
  const challenge = lesson.getByRole("button", {
    name: "Check the changed-bit count",
  });
  const run = lesson.getByRole("button", { name: "Run SHA-256 comparison" });

  await navigation.getByRole("button", { name: /Challenge/ }).click();
  await expect(challenge).toBeDisabled();
  await expect(lesson.getByText("Run the experiment first.")).toBeVisible();
  await navigation.getByRole("button", { name: /Run/ }).click();
  await run.click();
  await expect(lesson.getByText("Three digests generated.")).toBeVisible();
  await navigation.getByRole("button", { name: /Challenge/ }).click();
  await challenge.press("Enter");
  await expect(lesson.getByRole("status")).toContainText("122 bits");

  await navigation.getByRole("button", { name: /Run/ }).click();
  await run.click();
  await expect(lesson.getByText("Three digests generated.")).toBeVisible();
  await navigation.getByRole("button", { name: /Challenge/ }).click();
  await expect(lesson.getByRole("status")).toHaveCount(0);
});

test("reports the selected synthetic challenge and clears it when the case changes", async ({
  page,
}) => {
  await page.goto("/labs/pqc#ml-kem-lesson");
  const lesson = page.getByRole("region", { name: /ML-KEM-768: establish/ });
  await lesson
    .getByRole("button", { name: /Challenge/, exact: false })
    .first()
    .click();
  const scenarios = lesson.getByRole("group", { name: "Challenge scenarios" });
  const run = lesson.getByRole("button", { name: "Run safe challenge" });
  const current = scenarios.getByRole("button", {
    name: /Modify the ciphertext/,
  });
  const policy = scenarios.getByRole("button", {
    name: /Assume the public key identifies Alice/,
  });
  await expect(current).toHaveAttribute("aria-pressed", "true");
  await run.click();
  await expect(lesson.getByRole("status")).toContainText(
    "MATHEMATICAL FAILURE",
  );
  await policy.press("Enter");
  await expect(policy).toHaveAttribute("aria-pressed", "true");
  await expect(lesson.getByRole("status")).toHaveCount(0);
  await run.click();
  await expect(lesson.getByRole("status")).toContainText("POLICY FAILURE");
});

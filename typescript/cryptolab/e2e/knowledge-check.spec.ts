import { expect, test } from "@playwright/test";

test("resumes existing ML-KEM answers and explains each retry", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const key = "cryptolab.lesson-progress.v1.ml-kem-768";
    if (localStorage.getItem(key)) return;
    localStorage.setItem(
      key,
      JSON.stringify({
        schemaVersion: 1,
        lessonId: "ml-kem-768",
        currentSectionId: "check",
        completedActivityIds: [],
        predictions: {},
        knowledgeChecks: {
          "public-artifact": {
            choiceId: "ciphertext",
            correct: true,
            attempts: 1,
          },
        },
        updatedAt: "2026-12-09T00:00:00.000Z",
      }),
    );
  });
  await page.goto("/labs/pqc#ml-kem-lesson");
  const lesson = page.getByRole("region", { name: /ML-KEM-768: establish/ });
  const first = lesson.getByRole("group", { name: /Which artifact/ });
  await expect(
    first.getByRole("radio", { name: "ML-KEM ciphertext" }),
  ).toBeChecked();
  await expect(lesson.getByText("1 / 5 correct")).toBeVisible();

  await first
    .getByRole("radio", { name: "Private decapsulation key" })
    .press("Space");
  await expect(first.getByRole("status")).toContainText(
    "The decapsulation key remains with its owner.",
  );
  await expect(lesson.getByText("0 / 5 correct")).toBeVisible();
  await first.getByRole("radio", { name: "ML-KEM ciphertext" }).check();
  await expect(first.getByRole("status")).toContainText(
    "The ciphertext and encapsulation key are public.",
  );
  await expect(lesson.getByText("1 / 5 correct")).toBeVisible();

  await page.reload();
  await expect(
    first.getByRole("radio", { name: "ML-KEM ciphertext" }),
  ).toBeChecked();
  const saved = await page.evaluate(() =>
    JSON.parse(
      localStorage.getItem("cryptolab.lesson-progress.v1.ml-kem-768")!,
    ),
  );
  expect(saved.knowledgeChecks["public-artifact"]).toMatchObject({
    attempts: 3,
    correct: true,
  });
});

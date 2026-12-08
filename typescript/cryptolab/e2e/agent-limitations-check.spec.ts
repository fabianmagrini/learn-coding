import { expect, test } from "@playwright/test";

test("explains choices, scores corrected answers, and resets the check", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const quiz = page.getByRole("region", {
    name: "Check your understanding of agent limits",
  });
  const score = quiz.getByRole("status");

  await quiz
    .getByRole("radio", { name: "The entire fleet uses TLS 1.3." })
    .check();
  await expect(score).toHaveText("0 of 4 correct.");
  await expect(quiz.getByText(/A fleet claim needs evidence/)).toBeVisible();

  await quiz
    .getByRole("radio", { name: "The sampled session used TLS 1.3." })
    .press("Space");
  await expect(score).toHaveText("1 of 4 correct.");
  for (const name of [
    "The reference is absent from the inspected snapshot.",
    "The reported observation and its source reference.",
    "Send the current draft and test evidence for human review.",
  ]) {
    await quiz.getByRole("radio", { name }).check();
  }
  await expect(score).toHaveText("4 of 4 correct.");
  await quiz.getByRole("button", { name: "Reset knowledge check" }).click();
  await expect(score).toHaveText("0 of 4 correct.");
  await expect(quiz.getByRole("radio", { checked: true })).toHaveCount(0);
});

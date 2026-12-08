import { expect, test } from "@playwright/test";

test("reveals the worked benchmark interpretation using the keyboard", async ({
  page,
}) => {
  await page.goto("/labs/benchmark");
  const guide = page.getByRole("region", { name: "Interpret your benchmark" });
  await expect(guide.getByText("illustrative", { exact: true })).toBeVisible();
  const prompt = guide.getByText("Reveal interpretation", { exact: true });
  const answer = guide.getByText(
    "The middle of the batch timings stayed the same",
    { exact: false },
  );

  await expect(answer).toBeHidden();
  await prompt.focus();
  await prompt.press("Enter");
  await expect(answer).toBeVisible();
  await prompt.press("Space");
  await expect(answer).toBeHidden();
});

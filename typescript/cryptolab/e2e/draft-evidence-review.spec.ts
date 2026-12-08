import { expect, test } from "@playwright/test";

test("distinguishes a verified AI draft claim, a hypothesis, and a contradicted claim", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const exercise = page.getByRole("region", {
    name: "Check an AI draft against evidence",
  });
  const claim = exercise.getByLabel("Draft claim");
  const evidence = exercise.getByLabel("CBOM component evidence");
  const feedback = exercise.getByRole("status");

  await expect(evidence).toContainText("protocol-portal-tls");
  await exercise
    .getByRole("radio", { name: "Verified against the evidence" })
    .check();
  await expect(feedback).toContainText("Correct.");

  await claim.selectOption({ label: "Fleet-wide deployment" });
  await expect(feedback).toBeEmpty();
  await exercise
    .getByRole("radio", { name: "Verified against the evidence" })
    .check();
  await expect(feedback).toContainText("Recheck the claim");
  await exercise
    .getByRole("radio", { name: "Hypothesis requiring more evidence" })
    .check();
  await expect(feedback).toContainText("representative runtime evidence");

  await claim.selectOption({ label: "Key material export" });
  await expect(feedback).toBeEmpty();
  await expect(evidence).toContainText("material-record-key");
  await exercise
    .getByRole("radio", { name: "Contradicted by the evidence" })
    .press("Space");
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText("contain no value field");
});

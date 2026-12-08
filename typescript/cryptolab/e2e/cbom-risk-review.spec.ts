import { expect, test } from "@playwright/test";

test("grounds migration recommendations in a component and a verification step", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const exercise = page.getByRole("region", {
    name: "Review CBOM migration recommendations",
  });
  const evidence = exercise.getByLabel("Referenced CBOM evidence");
  const feedback = exercise.getByRole("status");

  await expect(evidence).toContainText("certificate-portal-leaf");
  await expect(evidence).toContainText("2027-05-01");
  await exercise.getByRole("radio", { name: /Replace the endpoint/ }).check();
  await expect(feedback).toContainText("Recheck the evidence.");
  await exercise
    .getByRole("radio", { name: /Check the current certificate/ })
    .press("Space");
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText("hostname, and trust chain");

  await exercise
    .getByLabel("Recommendation example")
    .selectOption({ label: "Encryption configuration" });
  await expect(feedback).toBeEmpty();
  await expect(evidence).toContainText("algorithm-record-aead");
  await exercise
    .getByRole("radio", { name: /Verify deployed encryption settings/ })
    .check();
  await expect(feedback).toContainText("Correct.");
  await expect(feedback).toContainText("reads of supported historical formats");
});

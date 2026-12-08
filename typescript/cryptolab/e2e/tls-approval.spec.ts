import { expect, test } from "@playwright/test";

test("requires fresh verification and human approval before recording a simulated change", async ({
  page,
}) => {
  await page.goto("/labs/ai");
  const lab = page.getByRole("region", { name: "Verify a proposed change" });
  const gate = lab.getByRole("region", {
    name: "Human approval and audit trail",
  });
  const approve = gate.getByRole("button", { name: "Approve this draft" });
  const apply = gate.getByRole("button", { name: "Apply in simulation" });
  const verify = lab.getByRole("button", { name: "Run generated tests" });
  const draft = lab.getByLabel("Policy draft");

  await expect(approve).toBeDisabled();
  await verify.click();
  await expect(approve).toBeDisabled();
  await draft.selectOption("1");
  await verify.click();
  await expect(apply).toBeDisabled();
  await approve.press("Enter");
  await expect(apply).toBeEnabled();
  await draft.selectOption("0");
  await expect(apply).toBeDisabled();

  await draft.selectOption("1");
  await verify.click();
  await approve.click();
  await apply.click();
  const entries = gate
    .getByRole("list", { name: "Session audit trail" })
    .getByRole("listitem");
  await expect(entries.last()).toHaveText("Draft B applied in the simulation.");
  await expect(
    entries.filter({ hasText: "Draft B approved by the learner." }),
  ).toHaveCount(2);
  await expect(apply).toBeDisabled();
});

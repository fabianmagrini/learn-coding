import { expect, test } from "@playwright/test";

test("compares RSA encryption and signing in the guided lesson", async ({
  page,
}) => {
  await page.goto("/labs/classical");
  const open = page.getByText("Open guided RSA lesson", { exact: true });
  await open.click();
  const lesson = page.getByRole("region", {
    name: "RSA encryption and signatures",
  });
  const sections = lesson.getByRole("navigation", { name: "Lesson sections" });
  await expect(lesson.getByRole("link", { name: /RFC 9958/ })).toBeVisible();
  await sections.getByRole("button", { name: /Predict/ }).click();
  await lesson
    .getByLabel("Bob’s public encryption key and Alice’s private signing key")
    .check();
  await sections.getByRole("button", { name: /Run/ }).click();
  await lesson.getByRole("button", { name: "Run OAEP and PSS" }).click();
  await expect(lesson.getByRole("status")).toHaveText(
    "Encryption and signature checks ran.",
  );
  await sections.getByRole("button", { name: /Inspect/ }).click();
  await expect(lesson.locator("code")).toHaveText([
    "2048 bits",
    "256 bytes",
    "256 bytes",
  ]);
  await expect(
    lesson.getByText("OAEP: original message recovered."),
  ).toBeVisible();
  await expect(
    lesson.getByText("PSS: original signature verified."),
  ).toBeVisible();
  await sections.getByRole("button", { name: /Challenge/ }).click();
  await lesson
    .getByRole("button", { name: "Verify the edited message" })
    .click();
  await expect(lesson.getByRole("status")).toHaveText(
    "PSS: edited message rejected.",
  );
  await sections.getByRole("button", { name: /Check/ }).click();
  await lesson.getByLabel("Encrypt it with RSA-OAEP").check();
  await lesson.getByLabel("Both RSA encryption and RSA signatures").check();
  await page.reload();
  await open.click();
  await expect(
    lesson.getByLabel("Both RSA encryption and RSA signatures"),
  ).toBeChecked();
});

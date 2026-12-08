import { expect, test } from "@playwright/test";

test("searches the glossary, recovers from an empty result, and opens a lesson by keyboard", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Look up a glossary term" })
    .press("Enter");
  const glossary = page.getByRole("region", { name: "Cryptography glossary" });
  const search = glossary.getByRole("searchbox");
  const clear = glossary.getByRole("button", { name: "Clear glossary search" });
  const status = glossary.getByRole("status");

  await expect(status).toHaveText("10 terms.");
  await search.fill("unlisted");
  await expect(status).toHaveText("No terms match your search.");
  await search.press("Tab");
  await expect(clear).toBeFocused();
  await clear.press("Enter");
  await expect(search).toBeFocused();
  await expect(status).toHaveText("10 terms.");

  await search.fill("key encapsulation mechanism");
  await expect(status).toHaveText("1 term.");
  await expect(glossary.getByText(/recipient decapsulates/)).toBeVisible();
  await search.press("Tab");
  await clear.press("Tab");
  const lesson = glossary.getByRole("link", { name: "Explore KEM in the lab" });
  await expect(lesson).toBeFocused();
  await lesson.press("Enter");
  await expect(page).toHaveURL(/\/labs\/pqc#ml-kem-lesson$/);
});

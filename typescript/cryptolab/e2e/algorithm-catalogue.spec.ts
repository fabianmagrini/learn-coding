import { expect, test } from "@playwright/test";

test("searches by purpose and opens the exact algorithm lesson", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Browse the algorithm catalogue" })
    .click();
  const catalogue = page.getByRole("region", { name: "Algorithm catalogue" });
  const search = catalogue.getByRole("searchbox");
  const status = catalogue.getByRole("status");

  await expect(status).toHaveText("12 results.");
  await search.fill("POST QUANTUM signatures");
  await expect(status).toHaveText("4 results.");
  await search.fill("nonexistent");
  await expect(status).toHaveText("No algorithms match your search.");
  await search.fill("ml dsa 65");
  await expect(status).toHaveText("1 result.");
  await catalogue.getByRole("link", { name: "ML-DSA-65" }).press("Enter");
  await expect(page).toHaveURL(/\/labs\/pqc#ml-dsa-65$/);
  await expect(page.locator("details#ml-dsa-65")).toHaveJSProperty(
    "open",
    true,
  );
  await expect(
    page.getByText("Open guided ML-DSA-65 lesson", { exact: true }),
  ).toBeInViewport();
});

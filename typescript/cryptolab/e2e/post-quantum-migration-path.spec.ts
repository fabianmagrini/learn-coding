import { expect, test } from "@playwright/test";

test("opens the post-quantum migration sequence from the overview", async ({
  page,
}) => {
  await page.goto("/");
  const path = page.getByRole("region", {
    name: "Post-quantum migration learning path",
  });
  await expect(path.getByText(/About 70 minutes/)).toBeVisible();

  for (const [label, destination, heading] of [
    [
      "Estimate a migration planning margin",
      "/labs/threat#mosca-calculator",
      "Mosca inequality calculator",
    ],
    [
      "Follow an ML-KEM key establishment",
      "/labs/pqc",
      "ML-KEM-768: establish a shared secret",
    ],
    [
      "Trace a hybrid TLS handshake",
      "/labs/hybrid#hybrid-tls",
      "Trace a hybrid TLS handshake",
    ],
    [
      "Check classical and hybrid peer compatibility",
      "/labs/hybrid#hybrid-compatibility",
      "Compare peer compatibility",
    ],
    [
      "Recover after a format migration fails",
      "/labs/agility#migration-recovery",
      "Recover from a failed format migration",
    ],
  ]) {
    await path.getByRole("link", { name: label }).press("Enter");
    await expect(page).toHaveURL(new RegExp(`${destination}$`));
    await expect(
      page.getByRole("heading", { name: heading, exact: true }),
    ).toBeInViewport();
    await page.goBack();
  }
});

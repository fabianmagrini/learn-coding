import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/labs/classical",
  "/labs/pqc",
  "/labs/agility",
  "/labs/discovery",
  "/labs/hybrid",
  "/labs/benchmark",
  "/labs/threat",
  "/labs/ai",
];

for (const route of routes) {
  test(`${route} has no automatically detectable WCAG A/AA violations`, async ({
    page,
  }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

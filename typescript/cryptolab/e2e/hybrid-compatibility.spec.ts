import { expect, test } from "@playwright/test";

test("compares shared groups and updates the compatibility matrix with policy", async ({
  page,
}) => {
  await page.goto("/labs/hybrid");
  const exercise = page.getByRole("region", {
    name: "Compare peer compatibility",
  });
  const table = exercise.getByRole("table", {
    name: "Negotiation outcomes by client and server capability",
  });
  const dual = table.getByRole("row").filter({
    has: page.getByRole("rowheader", {
      name: "Hybrid and classical",
      exact: true,
    }),
  });
  const hybrid = table.getByRole("row").filter({
    has: page.getByRole("rowheader", { name: "Hybrid only", exact: true }),
  });
  await expect(dual.getByRole("cell")).toHaveText([
    "Hybrid",
    "Hybrid",
    "Blocked: hybrid required",
  ]);
  await exercise.getByRole("checkbox", { name: "Require hybrid" }).uncheck();
  await expect(dual.getByRole("cell")).toHaveText([
    "Hybrid",
    "Hybrid",
    "Classical fallback",
  ]);
  await expect(hybrid.getByRole("cell")).toHaveText([
    "Hybrid",
    "Hybrid",
    "Blocked: no shared group",
  ]);
});

import { expect, test } from "@playwright/test";

test("compares chain costs and compact token field limits independently", async ({
  page,
}) => {
  await page.goto("/labs/benchmark");
  const view = page.getByRole("region", {
    name: "Compare protocol byte budgets",
  });
  const tls = view.getByRole("region", {
    name: "TLS shares and certificate chain",
  });
  const jwt = view.getByRole("region", {
    name: "Signed JWT and HTTP field value",
  });
  await expect(tls.getByRole("status")).toContainText("4208 bytes");
  await tls.getByLabel("Certificate chain fixture").selectOption("5200");
  await expect(tls.getByRole("status")).toContainText("7608 bytes");
  await jwt.getByLabel("Raw signature fixture").selectOption("2420");
  await expect(jwt.getByRole("status")).toContainText(
    "Exceeds the modeled limit.",
  );
  await jwt.getByLabel("Authorization value limit").selectOption("4096");
  await expect(jwt.getByRole("status")).toContainText("3621 bytes. Fits");
});

import { expect, test } from "@playwright/test";

test("separates negotiated TLS, policy, and leaf certificate metadata", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  const walkthrough = page.getByRole("region", {
    name: "Inspect certificate and TLS evidence",
  });
  const endpoint = walkthrough.getByLabel("Endpoint observation");
  const result = walkthrough.getByRole("status");
  const certificate = walkthrough.getByRole("region", {
    name: "Leaf certificate metadata",
  });

  await expect(result).toContainText("negotiated version is allowed");
  await expect(
    walkthrough.getByText("TLS_AES_128_GCM_SHA256", { exact: true }),
  ).toBeVisible();

  await endpoint.selectOption({ label: "partner.example.test" });
  await expect(result).toContainText("outside the intended policy");
  await expect(walkthrough.getByText("TLS 1.2", { exact: true })).toBeVisible();
  await expect(
    certificate.getByText("RSA-2048", { exact: true }),
  ).toBeVisible();
  await expect(
    certificate.getByText("ECDSA with SHA-256", { exact: true }),
  ).toBeVisible();

  await endpoint.selectOption({ label: "archive.example.test" });
  await expect(result).toContainText("No negotiated version was observed");
  await expect(
    certificate.getByText(
      "Certificate metadata is unavailable for this observation.",
    ),
  ).toBeVisible();
  await expect(certificate.getByText("RSA-2048", { exact: true })).toHaveCount(
    0,
  );
});

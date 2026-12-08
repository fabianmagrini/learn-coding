import { expect, test } from "@playwright/test";

test("classifies asset records and distinguishes a provider dependency", async ({
  page,
}) => {
  await page.goto("/labs/discovery");
  const exercise = page.getByRole("region", {
    name: "Classify cryptographic inventory records",
  });
  const record = exercise.getByLabel("Inventory record");
  const feedback = exercise.getByRole("status");

  await exercise.getByRole("radio", { name: "Protocol", exact: true }).check();
  await expect(feedback).toContainText("Classification: Algorithm.");

  const examples = [
    ["API server TLS leaf certificate", "Certificate", "issuer, expiry"],
    [
      "TLS 1.3 negotiated by the gateway",
      "Protocol",
      "negotiated protocol version",
    ],
    [
      "Opaque reference to a key held in a vault",
      "Related cryptographic material",
      "Keep the key itself in the vault.",
    ],
    [
      "Installed provider library and version",
      "Software dependency",
      "package identity and version",
    ],
    ["AES-256-GCM configuration", "Algorithm", "configured purpose"],
  ] as const;
  for (const [label, category, evidence] of examples) {
    await record.selectOption({ label });
    await expect(feedback).toBeEmpty();
    await exercise.getByRole("radio", { name: category, exact: true }).check();
    await expect(feedback).toContainText("Correct.");
    await expect(feedback).toContainText(evidence);
  }
});

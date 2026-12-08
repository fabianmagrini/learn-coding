import { expect, it } from "vitest";
import { cbomInventory } from "../../fixtures/learning/cbom-inventory";
import { generateSyntheticCbom } from "./cbom";

it("maps each asset to its CycloneDX properties and keeps fixture evidence with the component", () => {
  const bom = generateSyntheticCbom(cbomInventory);
  expect(bom).toMatchObject({
    $schema: "https://cyclonedx.org/schema/bom-1.7.schema.json",
    bomFormat: "CycloneDX",
    specVersion: "1.7",
    version: 1,
    metadata: {
      properties: [{ name: "cryptolab:provenance", value: "illustrative" }],
    },
  });
  expect(bom.components.map((component) => component.type)).toEqual(
    Array(4).fill("cryptographic-asset"),
  );
  const references = bom.components.map((component) => component["bom-ref"]);
  expect(references).toEqual(cbomInventory.map(({ id }) => id));
  expect(new Set(references).size).toBe(references.length);
  expect(bom.components.map((component) => component.cryptoProperties)).toEqual(
    [
      {
        assetType: "algorithm",
        algorithmProperties: {
          algorithmFamily: "AES",
          parameterSetIdentifier: "256",
          mode: "gcm",
        },
      },
      {
        assetType: "certificate",
        certificateProperties: {
          issuerName: "CN=Example Faculty CA",
          notValidAfter: "2027-05-01T00:00:00Z",
        },
      },
      {
        assetType: "protocol",
        protocolProperties: { type: "tls", version: "1.3" },
      },
      {
        assetType: "related-crypto-material",
        relatedCryptoMaterialProperties: { type: "secret-key", size: 256 },
      },
    ],
  );
  expect(bom.components.map((component) => component.properties)).toEqual(
    cbomInventory.map(({ evidence }) => [
      { name: "cryptolab:evidence", value: evidence },
    ]),
  );
});

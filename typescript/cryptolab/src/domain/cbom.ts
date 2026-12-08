type InventoryRecord = {
  id: string;
  name: string;
  evidence: string;
};

export type CbomAsset = InventoryRecord &
  (
    | { kind: "algorithm"; family: string; variant: string; mode: string }
    | { kind: "certificate"; issuer: string; expiresAt: string }
    | { kind: "protocol"; protocol: "tls"; version: string }
    | {
        kind: "related-crypto-material";
        materialType: "secret-key";
        bits: number;
      }
  );

function cryptoProperties(asset: CbomAsset) {
  switch (asset.kind) {
    case "algorithm":
      return {
        assetType: asset.kind,
        algorithmProperties: {
          algorithmFamily: asset.family,
          parameterSetIdentifier: asset.variant,
          mode: asset.mode,
        },
      };
    case "certificate":
      return {
        assetType: asset.kind,
        certificateProperties: {
          issuerName: asset.issuer,
          notValidAfter: asset.expiresAt,
        },
      };
    case "protocol":
      return {
        assetType: asset.kind,
        protocolProperties: { type: asset.protocol, version: asset.version },
      };
    case "related-crypto-material":
      return {
        assetType: asset.kind,
        relatedCryptoMaterialProperties: {
          type: asset.materialType,
          size: asset.bits,
        },
      };
  }
}

export function generateSyntheticCbom(assets: readonly CbomAsset[]) {
  return {
    $schema: "https://cyclonedx.org/schema/bom-1.7.schema.json",
    bomFormat: "CycloneDX",
    specVersion: "1.7",
    version: 1,
    metadata: {
      component: {
        type: "application",
        name: "CryptoLab synthetic inventory",
      },
      properties: [{ name: "cryptolab:provenance", value: "illustrative" }],
    },
    components: assets.map((asset) => ({
      type: "cryptographic-asset",
      "bom-ref": asset.id,
      name: asset.name,
      cryptoProperties: cryptoProperties(asset),
      properties: [{ name: "cryptolab:evidence", value: asset.evidence }],
    })),
  };
}

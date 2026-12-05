// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "./app";
import { ExperimentService } from "./experimentService";
import { KeyVault } from "./keyVault";
import { NobleMlKemProvider } from "./providers/nobleKemProvider";
import {
  NodeAeadProvider,
  NodeCryptoProvider,
  NodeSignatureProvider,
} from "./providers/nodeProvider";
import { SqliteExperimentRepository } from "./repository";

let app: FastifyInstance;
function service() {
  const vault = new KeyVault(),
    node = new NodeCryptoProvider(vault);
  return new ExperimentService(
    new SqliteExperimentRepository(":memory:"),
    new NodeAeadProvider(node),
    new NodeSignatureProvider(node),
    new NobleMlKemProvider(vault),
  );
}
beforeEach(async () => {
  app = await buildApp(service());
});
afterEach(() => app.close());

describe("experiment API", () => {
  it("validates input and limits messages", async () => {
    expect(
      (
        await app.inject({
          method: "POST",
          url: "/api/experiments/aead",
          payload: { message: "" },
        })
      ).statusCode,
    ).toBe(400);
    expect(
      (
        await app.inject({
          method: "POST",
          url: "/api/experiments/aead",
          payload: { message: "x".repeat(17_000) },
        })
      ).statusCode,
    ).toBe(400);
  });
  it("persists evidence and retrieves it by id", async () => {
    const created = await app.inject({
      method: "POST",
      url: "/api/experiments/signature",
      payload: { message: "approve" },
    });
    expect(created.statusCode).toBe(201);
    const result = created.json();
    expect(result.status).toBe("passed");
    expect(
      result.artifacts.find((x: any) => x.label === "Key handle").value,
    ).toMatch(/^key_/);
    expect(JSON.stringify(result)).not.toContain("PRIVATE KEY");
    expect(
      (
        await app.inject({
          method: "GET",
          url: `/api/experiments/${result.id}`,
        })
      ).json(),
    ).toEqual(result);
  });
  it("executes real ML-KEM and records only redacted secret evidence", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/experiments/kem",
    });
    expect(response.statusCode).toBe(201);
    const result = response.json();
    expect(result).toMatchObject({ algorithm: "ML-KEM-768", status: "passed" });
    expect(
      result.artifacts.find((x: any) => x.label === "Shared secret"),
    ).toMatchObject({ value: "redacted", byteLength: 32 });
  });
  it("lists algorithms, providers, and experiment history", async () => {
    await app.inject({
      method: "POST",
      url: "/api/experiments/aead",
      payload: { message: "hello" },
    });
    expect((await app.inject("/api/algorithms")).json()).toHaveLength(3);
    expect((await app.inject("/api/providers")).json()).toHaveLength(2);
    expect((await app.inject("/api/experiments")).json()).toHaveLength(1);
  });
  it("returns useful errors for invalid and missing ids", async () => {
    expect((await app.inject("/api/experiments/nope")).statusCode).toBe(400);
    expect(
      (
        await app.inject(
          "/api/experiments/00000000-0000-4000-8000-000000000000",
        )
      ).statusCode,
    ).toBe(404);
  });
  it("rate limits repeated requests", async () => {
    await app.close();
    app = await buildApp(service(), { rateLimitMax: 1 });
    expect((await app.inject("/api/health")).statusCode).toBe(200);
    expect((await app.inject("/api/health")).statusCode).toBe(429);
  });
});

import rateLimit from "@fastify/rate-limit";
import Fastify, { type FastifyReply } from "fastify";
import { z } from "zod";
import type { ExperimentService } from "./experimentService.js";
const messageSchema = z.object({ message: z.string().min(1).max(16_384) });
export async function buildApp(
  service: ExperimentService,
  options: { rateLimitMax?: number } = {},
) {
  const app = Fastify({
    logger: false,
    bodyLimit: 20_000,
    requestTimeout: 10_000,
  });
  await app.register(rateLimit, {
    max: options.rateLimitMax ?? 60,
    timeWindow: "1 minute",
  });
  app.get("/api/health", async () => ({ status: "ok" }));
  app.get("/api/algorithms", async () => [
    {
      id: "AES-256-GCM",
      purpose: "Authenticated encryption",
      provider: "node:crypto",
    },
    {
      id: "ECDSA-P256-SHA256",
      purpose: "Digital signatures",
      provider: "node:crypto",
    },
    {
      id: "ML-KEM-768",
      purpose: "Post-quantum key establishment",
      provider: "@noble/post-quantum",
    },
  ]);
  app.get("/api/providers", async () => [
    { id: "node:crypto", trust: "platform" },
    { id: "@noble/post-quantum", trust: "educational" },
  ]);
  app.get("/api/experiments", async () => service.list());
  app.get("/api/experiments/:id", async (req, reply) => {
    const p = z.object({ id: z.uuid() }).safeParse(req.params);
    if (!p.success)
      return reply.code(400).send({ error: "Invalid experiment id" });
    return (
      service.get(p.data.id) ??
      reply.code(404).send({ error: "Experiment not found" })
    );
  });
  app.post("/api/experiments/aead", async (req, reply) =>
    run(messageSchema, req.body, reply, (x) => service.runAead(x.message)),
  );
  app.post("/api/experiments/signature", async (req, reply) =>
    run(messageSchema, req.body, reply, (x) => service.runSignature(x.message)),
  );
  app.post("/api/experiments/kem", async (_req, reply) =>
    reply.code(201).send(await service.runKem()),
  );
  return app;
}
async function run<T>(
  schema: z.ZodType<T>,
  body: unknown,
  reply: FastifyReply,
  execute: (input: T) => Promise<unknown>,
) {
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return reply
      .code(400)
      .send({ error: "Invalid request", issues: parsed.error.issues });
  return reply.code(201).send(await execute(parsed.data));
}

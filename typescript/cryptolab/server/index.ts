import { mkdirSync } from "node:fs";
import { buildApp } from "./app.js";
import { ExperimentService } from "./experimentService.js";
import { KeyVault } from "./keyVault.js";
import { NobleMlKemProvider } from "./providers/nobleKemProvider.js";
import {
  NodeAeadProvider,
  NodeCryptoProvider,
  NodeSignatureProvider,
} from "./providers/nodeProvider.js";
import { SqliteExperimentRepository } from "./repository.js";
mkdirSync("data", { recursive: true });
const vault = new KeyVault(),
  node = new NodeCryptoProvider(vault);
const service = new ExperimentService(
  new SqliteExperimentRepository(
    process.env.CRYPTOLAB_DB ?? "data/experiments.sqlite",
  ),
  new NodeAeadProvider(node),
  new NodeSignatureProvider(node),
  new NobleMlKemProvider(vault),
);
const app = await buildApp(service);
await app.listen({
  host: "127.0.0.1",
  port: Number(process.env.API_PORT ?? 8787),
});

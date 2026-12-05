import { DatabaseSync } from "node:sqlite";
import type { ExperimentRepository, ExperimentResult } from "./domain.js";
type Row = {
  id: string;
  type: ExperimentResult["type"];
  algorithm: string;
  provider: string;
  status: ExperimentResult["status"];
  duration_ms: number;
  artifacts: string;
  assertions: string;
  created_at: string;
};
export class SqliteExperimentRepository implements ExperimentRepository {
  readonly #db: DatabaseSync;
  constructor(path = "cryptolab.sqlite") {
    this.#db = new DatabaseSync(path);
    this.#db.exec(
      "CREATE TABLE IF NOT EXISTS experiments (id TEXT PRIMARY KEY,type TEXT NOT NULL,algorithm TEXT NOT NULL,provider TEXT NOT NULL,status TEXT NOT NULL,duration_ms REAL NOT NULL,artifacts TEXT NOT NULL,assertions TEXT NOT NULL,created_at TEXT NOT NULL)",
    );
  }
  save(r: ExperimentResult) {
    this.#db
      .prepare("INSERT INTO experiments VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .run(
        r.id,
        r.type,
        r.algorithm,
        r.provider,
        r.status,
        r.durationMs,
        JSON.stringify(r.artifacts),
        JSON.stringify(r.assertions),
        r.createdAt,
      );
  }
  findById(id: string) {
    const row = this.#db
      .prepare("SELECT * FROM experiments WHERE id=?")
      .get(id) as Row | undefined;
    return row ? map(row) : undefined;
  }
  list(limit = 20) {
    return (
      this.#db
        .prepare("SELECT * FROM experiments ORDER BY created_at DESC LIMIT ?")
        .all(limit) as unknown as Row[]
    ).map(map);
  }
}
function map(r: Row): ExperimentResult {
  return {
    id: r.id,
    type: r.type,
    algorithm: r.algorithm,
    provider: r.provider,
    status: r.status,
    durationMs: r.duration_ms,
    artifacts: JSON.parse(r.artifacts),
    assertions: JSON.parse(r.assertions),
    createdAt: r.created_at,
  };
}

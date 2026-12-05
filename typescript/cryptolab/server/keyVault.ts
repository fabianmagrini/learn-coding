import { randomUUID } from "node:crypto";
type Entry = { value: unknown; expiresAt: number };
/** Process-local opaque key store. Secret material never crosses the API boundary. */
export class KeyVault {
  readonly #entries = new Map<string, Entry>();
  constructor(
    private readonly ttlMs = 5 * 60_000,
    private readonly now = () => Date.now(),
  ) {}
  store(value: unknown) {
    this.purgeExpired();
    const id = `key_${randomUUID()}`;
    this.#entries.set(id, { value, expiresAt: this.now() + this.ttlMs });
    return id;
  }
  resolve<T>(id: string): T | undefined {
    const e = this.#entries.get(id);
    if (!e || e.expiresAt <= this.now()) {
      this.#entries.delete(id);
      return undefined;
    }
    return e.value as T;
  }
  purgeExpired() {
    let n = 0;
    for (const [id, e] of this.#entries)
      if (e.expiresAt <= this.now()) {
        this.#entries.delete(id);
        n++;
      }
    return n;
  }
}

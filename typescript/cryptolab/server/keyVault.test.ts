// @vitest-environment node
import { describe, expect, it } from "vitest";
import { KeyVault } from "./keyVault";
describe("KeyVault", () => {
  it("returns opaque handles and expires secret material", () => {
    let now = 100;
    const vault = new KeyVault(10, () => now);
    const id = vault.store("secret");
    expect(id).toMatch(/^key_/);
    expect(id).not.toContain("secret");
    expect(vault.resolve(id)).toBe("secret");
    now = 111;
    expect(vault.resolve(id)).toBeUndefined();
  });
  it("purges expired entries", () => {
    let now = 0;
    const vault = new KeyVault(1, () => now);
    vault.store("a");
    vault.store("b");
    now = 2;
    expect(vault.purgeExpired()).toBe(2);
  });
});

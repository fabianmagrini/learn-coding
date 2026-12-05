import { describe, expect, it, vi } from "vitest";
import { sha256Text, type DigestProvider } from "./hash";

describe("sha256Text", () => {
  it("returns the known SHA-256 vector for abc", async () => {
    await expect(sha256Text("abc")).resolves.toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });

  it("encodes Unicode input as UTF-8 and requests SHA-256", async () => {
    const digest = vi.fn<DigestProvider["digest"]>(
      async () => new Uint8Array([0xab, 0xcd]).buffer,
    );
    const provider: DigestProvider = { digest };

    await expect(sha256Text("🔐", provider)).resolves.toBe("abcd");
    expect(digest).toHaveBeenCalledOnce();
    const [algorithm, data] = digest.mock.calls[0];
    expect(algorithm).toBe("SHA-256");
    expect(Array.from(new Uint8Array(data as ArrayBuffer))).toEqual([
      240, 159, 148, 144,
    ]);
  });

  it("propagates provider failures to the caller", async () => {
    const provider: DigestProvider = {
      digest: vi.fn().mockRejectedValue(new Error("provider offline")),
    };
    await expect(sha256Text("message", provider)).rejects.toThrow(
      "provider offline",
    );
  });
});

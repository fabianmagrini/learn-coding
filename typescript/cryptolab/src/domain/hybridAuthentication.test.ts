import { expect, it } from "vitest";
import { assessHybridAuthentication } from "./hybridAuthentication";

it.each([
  [true, true, true, "Accept in this model"],
  [false, true, true, "Identity check failed"],
  [true, false, true, "Transcript signature check failed"],
  [true, true, false, "Key confirmation failed"],
])(
  "requires identity %s, signature %s, and confirmation %s",
  (trustedIdentity, transcriptSignature, keyConfirmation, expected) => {
    expect(
      assessHybridAuthentication({
        trustedIdentity,
        transcriptSignature,
        keyConfirmation,
      }),
    ).toBe(expected);
  },
);

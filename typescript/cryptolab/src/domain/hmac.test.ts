import { expect, it } from "vitest";
import { runHmacExample } from "./hmac";

it("matches RFC 4231 case 1 and rejects the edited message and unrelated key", async () => {
  expect(await runHmacExample()).toEqual({
    tag: "b0344c61d8db38535ca8afceaf0bf12b881dc200c9833da726e9376c2e32cff7",
    original: true,
    edited: false,
    wrongKey: false,
  });
});

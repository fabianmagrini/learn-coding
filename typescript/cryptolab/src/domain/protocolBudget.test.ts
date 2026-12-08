import { expect, it } from "vitest";
import { compactTokenBudget } from "./protocolBudget";

it("encodes each compact segment separately and counts the field prefix", () => {
  expect(compactTokenBudget(32, 256, 64, 480)).toEqual({
    token: 473,
    authorizationValue: 480,
    fits: true,
  });
  expect(compactTokenBudget(32, 256, 2420, 1024)).toEqual({
    token: 3614,
    authorizationValue: 3621,
    fits: false,
  });
});

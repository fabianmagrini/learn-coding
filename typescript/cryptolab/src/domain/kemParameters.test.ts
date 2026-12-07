import { expect, it } from "vitest";
import { assessKemBudget } from "./kemParameters";

it("counts the two public artifacts and keeps the byte budget and category independent", () => {
  const [smaller, larger] = assessKemBudget(1568, 3);
  expect(smaller).toMatchObject({
    publicBytes: 1568,
    fitsBudget: true,
    meetsCategory: false,
    sharedSecret: 32,
  });
  expect(larger).toMatchObject({
    publicBytes: 2272,
    fitsBudget: false,
    meetsCategory: true,
    sharedSecret: 32,
  });
  expect(
    assessKemBudget(2272, 1).every(
      ({ fitsBudget, meetsCategory }) => fitsBudget && meetsCategory,
    ),
  ).toBe(true);
});

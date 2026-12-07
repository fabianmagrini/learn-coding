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
    assessKemBudget(3136, 1).every(
      ({ fitsBudget, meetsCategory }) => fitsBudget && meetsCategory,
    ),
  ).toBe(true);
});

it("requires 3136 public bytes for the only category 5 option", () => {
  const eligible = (budget: number) =>
    assessKemBudget(budget, 5)
      .filter(({ fitsBudget, meetsCategory }) => fitsBudget && meetsCategory)
      .map(({ name }) => name);
  expect(eligible(3135)).toEqual([]);
  expect(eligible(3136)).toEqual(["ML-KEM-1024"]);
});

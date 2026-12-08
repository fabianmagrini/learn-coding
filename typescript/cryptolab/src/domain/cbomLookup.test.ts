import { expect, it } from "vitest";
import { cbomInventory } from "../../fixtures/learning/cbom-inventory";
import { generateSyntheticCbom } from "./cbom";
import { inspectCbomComponent } from "./cbomLookup";

const { components } = generateSyntheticCbom(cbomInventory);

it("returns identical structured responses for the same input and snapshot", () => {
  const input = { reference: "protocol-portal-tls" };
  const first = inspectCbomComponent(components, input);
  const second = inspectCbomComponent(components, input);
  expect(first).toEqual({
    status: "found",
    reference: input.reference,
    component: components.find((item) => item["bom-ref"] === input.reference),
  });
  expect(JSON.stringify(second)).toBe(JSON.stringify(first));
});

it("distinguishes an unknown reference from an exact match", () => {
  expect(
    inspectCbomComponent(components, { reference: "protocol-portal" }),
  ).toEqual({
    status: "not-found",
    reference: "protocol-portal",
  });
});

it.each([
  null,
  7,
  {},
  { reference: 4 },
  { reference: "" },
  { reference: "space here" },
  { reference: "a".repeat(81) },
])("returns a structured validation error for %j", (input) => {
  expect(inspectCbomComponent(components, input)).toEqual({
    status: "invalid-input",
    message: "Provide a lowercase component reference.",
  });
});

import type { generateSyntheticCbom } from "./cbom";

type Components = ReturnType<typeof generateSyntheticCbom>["components"];

export function inspectCbomComponent(
  components: Readonly<Components>,
  input: unknown,
) {
  if (
    typeof input !== "object" ||
    input === null ||
    !("reference" in input) ||
    typeof input.reference !== "string" ||
    !/^[a-z0-9-]{1,80}$/.test(input.reference)
  ) {
    return {
      status: "invalid-input",
      message: "Provide a lowercase component reference.",
    } as const;
  }

  const { reference } = input;
  const component = components.find(
    (candidate) => candidate["bom-ref"] === reference,
  );
  return component
    ? ({ status: "found", reference, component } as const)
    : ({ status: "not-found", reference } as const);
}

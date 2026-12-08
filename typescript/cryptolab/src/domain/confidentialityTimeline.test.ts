import { expect, it } from "vitest";
import { recordedTrafficTimeline } from "./confidentialityTimeline";

it("keeps the captured session in scope after new connections migrate", () => {
  const result = recordedTrafficTimeline(12, 8);
  expect(result.events.map(({ id, year }) => [id, year])).toEqual([
    ["capture", 0],
    ["migration", 3],
    ["capability", 8],
    ["expiry", 12],
  ]);
  expect(result.yearsStillSensitive).toBe(4);
});

it("returns zero when capability arrives at or after expiry", () => {
  const sameYear = recordedTrafficTimeline(8, 8);
  expect(
    sameYear.events.filter(({ year }) => year === 8).map(({ id }) => id),
  ).toEqual(["expiry", "capability"]);
  expect(sameYear.yearsStillSensitive).toBe(0);

  const expired = recordedTrafficTimeline(5, 8);
  expect(expired.events.map(({ id }) => id)).toEqual([
    "capture",
    "migration",
    "expiry",
    "capability",
  ]);
  expect(expired.yearsStillSensitive).toBe(0);
});

import { describe, expect, it } from "vitest";
import {
  createLessonProgress,
  readLessonProgress,
  serializeLessonProgress,
} from "./progress";

describe("lesson progress", () => {
  it("creates and serializes versioned progress without cryptographic artifacts", () => {
    const progress = createLessonProgress(
      "ml-kem-768",
      "learn",
      new Date("2026-12-06T00:00:00.000Z"),
    );
    expect(JSON.parse(serializeLessonProgress(progress))).toEqual(progress);
  });

  it("reads matching progress and rejects missing, malformed, invalid, or unrelated state", () => {
    const progress = createLessonProgress("ml-kem-768", "learn");
    expect(
      readLessonProgress(serializeLessonProgress(progress), "ml-kem-768"),
    ).toEqual(progress);
    expect(readLessonProgress(null, "ml-kem-768")).toBeUndefined();
    expect(readLessonProgress("not-json", "ml-kem-768")).toBeUndefined();
    expect(
      readLessonProgress(JSON.stringify({ schemaVersion: 1 }), "ml-kem-768"),
    ).toBeUndefined();
    expect(
      readLessonProgress(serializeLessonProgress(progress), "another-lesson"),
    ).toBeUndefined();
  });
});

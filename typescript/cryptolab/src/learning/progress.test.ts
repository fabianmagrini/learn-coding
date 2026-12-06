import { describe, expect, it } from "vitest";
import {
  createLessonProgressStore,
  createLessonProgress,
  lessonProgressKey,
  LESSON_PROGRESS_KEY,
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

  it("stores each lesson independently and supports export and deletion", () => {
    const storage = window.localStorage;
    const store = createLessonProgressStore(storage);
    const progress = createLessonProgress("ml-kem-768", "learn");
    expect(store.save(progress)).toBe(true);
    expect(store.load("ml-kem-768")).toEqual(progress);
    expect(JSON.parse(store.export("ml-kem-768")!)).toEqual(progress);
    expect(storage.getItem(lessonProgressKey("ml-kem-768"))).not.toBeNull();
    store.remove("ml-kem-768");
    expect(store.load("ml-kem-768")).toBeUndefined();
    expect(store.export("ml-kem-768")).toBeUndefined();
  });

  it("migrates matching legacy progress into the per-lesson namespace", () => {
    const progress = createLessonProgress("ml-kem-768", "learn");
    localStorage.setItem(
      LESSON_PROGRESS_KEY,
      serializeLessonProgress(progress),
    );
    const store = createLessonProgressStore(localStorage);
    expect(store.load("ml-kem-768")).toEqual(progress);
    expect(localStorage.getItem(LESSON_PROGRESS_KEY)).toBeNull();
    expect(
      localStorage.getItem(lessonProgressKey("ml-kem-768")),
    ).not.toBeNull();
  });

  it("fails safely when browser storage is unavailable", () => {
    const unavailable = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
    };
    const store = createLessonProgressStore(unavailable);
    expect(store.load("ml-kem-768")).toBeUndefined();
    expect(store.save(createLessonProgress("ml-kem-768", "learn"))).toBe(false);
    expect(() => store.remove("ml-kem-768")).not.toThrow();
  });
});

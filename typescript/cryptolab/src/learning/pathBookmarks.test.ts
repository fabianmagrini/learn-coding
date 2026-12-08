import { expect, it } from "vitest";
import { createPathBookmarkStore, PATH_BOOKMARKS_KEY } from "./pathBookmarks";

it("round trips versioned bookmarks and removes only the bookmark record when cleared", () => {
  const data = new Map<string, string>([["lesson", "existing progress"]]);
  const store = createPathBookmarkStore({
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  });
  expect(store.load()).toEqual([]);
  expect(store.save(["beginner-path", "beginner-path"])).toBe(true);
  expect(JSON.parse(data.get(PATH_BOOKMARKS_KEY)!)).toMatchObject({
    schemaVersion: 1,
  });
  expect(store.load()).toEqual(["beginner-path"]);
  data.set(PATH_BOOKMARKS_KEY, "corrupt");
  expect(store.load()).toEqual([]);
  data.set(
    PATH_BOOKMARKS_KEY,
    '{"schemaVersion":2,"pathIds":["beginner-path"]}',
  );
  expect(store.load()).toEqual([]);
  expect(store.save([])).toBe(true);
  expect(data.has(PATH_BOOKMARKS_KEY)).toBe(false);
  expect(data.get("lesson")).toBe("existing progress");
});

it("handles unavailable browser storage", () => {
  const blocked = () => {
    throw new Error("storage blocked");
  };
  const store = createPathBookmarkStore({
    getItem: blocked,
    setItem: blocked,
    removeItem: blocked,
  });
  expect(store.load()).toEqual([]);
  expect(store.save(["beginner-path"])).toBe(false);
});

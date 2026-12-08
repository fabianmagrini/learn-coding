import { z } from "zod";

export const PATH_BOOKMARKS_KEY = "cryptolab.path-bookmarks.v1";
const bookmarkSchema = z.object({
  schemaVersion: z.literal(1),
  pathIds: z.array(z.string().regex(/^[a-z0-9-]+$/)),
});

export function createPathBookmarkStore(
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">,
) {
  return {
    load(): string[] {
      try {
        const raw = storage.getItem(PATH_BOOKMARKS_KEY);
        if (raw === null) return [];
        const bookmark = bookmarkSchema.safeParse(JSON.parse(raw));
        return bookmark.success ? [...new Set(bookmark.data.pathIds)] : [];
      } catch {
        return [];
      }
    },
    save(pathIds: readonly string[]): boolean {
      try {
        if (pathIds.length) {
          const bookmark = bookmarkSchema.parse({ schemaVersion: 1, pathIds });
          storage.setItem(PATH_BOOKMARKS_KEY, JSON.stringify(bookmark));
        } else {
          storage.removeItem(PATH_BOOKMARKS_KEY);
        }
        return true;
      } catch {
        return false;
      }
    },
  };
}

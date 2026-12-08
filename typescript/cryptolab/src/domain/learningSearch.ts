export function filterLearningEntries<T>(
  entries: readonly T[],
  query: string,
  describe: (entry: T) => string,
) {
  const terms = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return entries.filter((entry) => {
    const searchable = describe(entry).toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
}

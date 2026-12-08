export function findDependencyPath(
  graph: ReadonlyMap<string, readonly string[]>,
  root: string,
  target: string,
): string[] | undefined {
  const queue = [[root]];
  const visited = new Set([root]);

  // Visit shorter paths first and enqueue each package at most once.
  for (let index = 0; index < queue.length; index++) {
    const path = queue[index];
    const current = path[path.length - 1];
    if (current === target && graph.has(current)) return path;

    for (const dependency of graph.get(current) ?? []) {
      if (visited.has(dependency)) continue;
      visited.add(dependency);
      queue.push([...path, dependency]);
    }
  }
  return undefined;
}

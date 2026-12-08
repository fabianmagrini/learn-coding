export function findRepeatedBlocks(blocks: readonly string[]) {
  const positionsByBlock = new Map<string, number[]>();
  blocks.forEach((block, index) => {
    const positions = positionsByBlock.get(block) ?? [];
    positions.push(index + 1);
    positionsByBlock.set(block, positions);
  });

  return Array.from(positionsByBlock, ([block, positions]) => ({
    block,
    positions,
  })).filter(({ positions }) => positions.length > 1);
}

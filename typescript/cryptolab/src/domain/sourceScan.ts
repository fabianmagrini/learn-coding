// Deliberately limited to same-line declarations in the synthetic walkthrough.
const callPattern =
  /^\s*const\s+\w+\s*=\s*(createHash|createCipheriv)\(\s*(?:"([a-zA-Z0-9-]+)"|'([a-zA-Z0-9-]+)'|(\w+))\s*(?=[,)])/;

export function scanToyCryptoSource(source: string) {
  return source.split(/\r?\n/).flatMap((line, index) => {
    const call = callPattern.exec(line);
    if (!call) return [];
    const [, api, doubleQuoted, singleQuoted, identifier] = call;
    const literal = doubleQuoted ?? singleQuoted;

    return [
      {
        line: index + 1,
        api,
        argument: literal ?? identifier,
        kind: literal === undefined ? "unresolved" : "literal",
      },
    ];
  });
}

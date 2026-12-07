export type RecordHeader = Readonly<{ version: number; keyId: number }>;
export type Writer = Readonly<{
  version: 1 | 2;
  keyId: number;
  retainedKeys: readonly number[];
}>;

export const initialWriter: Writer = {
  version: 1,
  keyId: 1,
  retainedKeys: [1],
};

export function rotateWriter(writer: Writer): Writer {
  const keyId = writer.keyId + 1;
  return { ...writer, keyId, retainedKeys: [...writer.retainedKeys, keyId] };
}

export function writeHeader({ version, keyId }: Writer): RecordHeader {
  return { version, keyId };
}

/** Illustrative read prerequisites over trusted synthetic metadata. */
export function inspectRead(
  header: RecordHeader,
  retainedKeys: readonly number[],
) {
  if (header.version !== 1 && header.version !== 2) return "Unsupported format";
  if (!retainedKeys.includes(header.keyId)) return "Key unavailable";
  return "Readable in this model";
}

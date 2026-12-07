import { expect, it } from "vitest";
import {
  initialWriter,
  inspectRead,
  rotateWriter,
  writeHeader,
} from "./rotationModel";

it("keeps old headers immutable, retains old keys, and versions the format independently", () => {
  const old = writeHeader(initialWriter);
  const rotated = rotateWriter(initialWriter);
  expect(old).toEqual({ version: 1, keyId: 1 });
  expect(writeHeader(rotated)).toEqual({ version: 1, keyId: 2 });
  expect(writeHeader({ ...rotated, version: 2 })).toEqual({
    version: 2,
    keyId: 2,
  });
  expect(inspectRead(old, rotated.retainedKeys)).toBe("Readable in this model");
  expect(inspectRead(old, [rotated.keyId])).toBe("Key unavailable");
  expect(inspectRead({ ...old, version: 99 }, rotated.retainedKeys)).toBe(
    "Unsupported format",
  );
});

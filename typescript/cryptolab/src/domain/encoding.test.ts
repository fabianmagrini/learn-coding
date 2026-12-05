import { describe, expect, it } from 'vitest';
import { toHex } from './encoding';

describe('toHex', () => {
  it('preserves leading zeroes and uses lower-case output', () => {
    expect(toHex(new Uint8Array([0, 1, 15, 16, 255]))).toBe('00010f10ff');
  });

  it('returns an empty string for no bytes', () => {
    expect(toHex(new Uint8Array())).toBe('');
  });
});

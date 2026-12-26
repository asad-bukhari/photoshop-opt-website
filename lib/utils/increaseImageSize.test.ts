import { describe, expect, it } from 'vitest';
import {
  enlargeJpeg,
  hasJpegSignature,
  isSupportedGrowthInput,
  jpegCommentInsertionOffset,
  MAX_GROWTH_BYTES,
  targetKbToBytes
} from './increaseImageSize';

function makeJpegFixture(size = 1000): Uint8Array {
  const start = [
    0xff, 0xd8,
    0xff, 0xe0, 0x00, 0x04, 0xff, 0xd9,
    0xff, 0xc0, 0x00, 0x0b, 0x08, 0x00, 0x01, 0x00, 0x01, 0x01, 0x01, 0x11, 0x00,
    0xff, 0xda, 0x00, 0x08, 0x01, 0x01, 0x00, 0x00, 0x3f, 0x00
  ];
  const entropy = [0x05, 0xff, 0x00, 0x08, 0xff, 0xd0, 0x03];
  const result = new Uint8Array(size);
  result.set(start);
  result.set(entropy, start.length);
  result[size - 2] = 0xff;
  result[size - 1] = 0xd9;
  return result;
}

function readCommentLengths(bytes: Uint8Array, start: number): number[] {
  const lengths: number[] = [];
  let cursor = start;
  while (bytes[cursor] === 0xff && bytes[cursor + 1] === 0xfe) {
    const length = 2 + (bytes[cursor + 2] << 8) + bytes[cursor + 3];
    lengths.push(length);
    cursor += length;
  }
  return lengths;
}

describe('target size in decimal KB', () => {
  it('converts exact integer and fractional KB to bytes', () => {
    expect(targetKbToBytes('20')).toBe(20_000);
    expect(targetKbToBytes('20.015')).toBe(20_015);
    expect(targetKbToBytes('10000')).toBe(MAX_GROWTH_BYTES);
  });

  it('rejects invalid or out-of-range targets', () => {
    for (const value of ['', '0', '1.0001', '10000.001', '-20', 'Infinity', '20e2']) {
      expect(() => targetKbToBytes(value)).toThrow();
    }
  });
});

describe('JPEG size adjustment', () => {
  it('identifies only supported image signatures', () => {
    expect(hasJpegSignature(makeJpegFixture())).toBe(true);
    expect(isSupportedGrowthInput(makeJpegFixture())).toBe(true);
    expect(isSupportedGrowthInput(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(true);
    expect(isSupportedGrowthInput(new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]))).toBe(true);
    expect(isSupportedGrowthInput(new Uint8Array([0x47, 0x49, 0x46]))).toBe(false);
  });

  it('inserts valid comments before the first scan without changing original bytes', () => {
    const original = makeJpegFixture();
    const insertion = jpegCommentInsertionOffset(original);
    expect(original[insertion + 1]).toBe(0xda);
    const target = 20_000;
    const output = enlargeJpeg(original, target);
    const added = target - original.length;
    expect(output.length).toBe(target);
    expect(readCommentLengths(output, insertion)).toEqual([added]);
    expect(output.subarray(0, insertion)).toEqual(original.subarray(0, insertion));
    expect(output.subarray(insertion + added)).toEqual(original.subarray(insertion));
    expect(jpegCommentInsertionOffset(output)).toBe(insertion + added);
  });

  it('splits large growth into legal comment lengths, including a tiny final remainder', () => {
    const original = makeJpegFixture();
    const insertion = jpegCommentInsertionOffset(original);
    for (const growth of [4, 65_537, 65_538, 65_539, 65_540, 190_001]) {
      const output = enlargeJpeg(original, original.length + growth);
      const lengths = readCommentLengths(output, insertion);
      expect(lengths.every((length) => length >= 4 && length <= 65_537)).toBe(true);
      expect(lengths.reduce((sum, length) => sum + length, 0)).toBe(growth);
      expect(output.subarray(insertion + growth)).toEqual(original.subarray(insertion));
    }
  });

  it('copies an already exact JPEG and rejects non-representable or smaller sizes', () => {
    const original = makeJpegFixture(2000);
    expect(enlargeJpeg(original, 2000)).toEqual(original);
    for (const target of [1999, 2001, 2002, 2003, MAX_GROWTH_BYTES + 1]) {
      expect(() => enlargeJpeg(original, target)).toThrow();
    }
  });

  it('rejects missing and malformed markers, invalid lengths, and trailing junk', () => {
    const original = makeJpegFixture();
    const badLength = new Uint8Array(original);
    badLength[4] = 0;
    badLength[5] = 1;
    const trailing = new Uint8Array(original.length + 1);
    trailing.set(original);
    for (const bytes of [new Uint8Array(4), original.subarray(0, original.length - 2), badLength, trailing]) {
      expect(() => enlargeJpeg(bytes, 20_000)).toThrow();
    }
  });
});

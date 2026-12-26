import { describe, expect, it } from 'vitest';
import { cleanSignaturePixels, paddedSignatureBounds, signatureOutputSize } from './signatureCleanup';

describe('cleanSignaturePixels', () => {
  it('removes paper and keeps solid black and colored ink', () => {
    const pixels = new Uint8ClampedArray([
      255, 255, 255, 255, 250, 247, 246, 255,
      0, 0, 0, 255, 20, 50, 150, 255
    ]);
    expect(cleanSignaturePixels(pixels, 2, 2, 35)).toEqual({ x: 0, y: 1, width: 2, height: 1 });
    expect(Array.from(pixels.slice(0, 8))).toEqual([0, 0, 0, 0, 0, 0, 0, 0]);
    expect(Array.from(pixels.slice(8, 12))).toEqual([0, 0, 0, 255]);
    expect(pixels[15]).toBeGreaterThan(0);
    expect(pixels[14]).toBeGreaterThan(pixels[12]);
  });

  it('keeps faint gray ink semitransparent and allows strength adjustments', () => {
    const lighter = new Uint8ClampedArray([180, 180, 180, 255]);
    const stronger = new Uint8ClampedArray(lighter);
    expect(cleanSignaturePixels(lighter, 1, 1, 5)).not.toBeNull();
    expect(lighter[3]).toBeGreaterThan(0);
    expect(lighter[3]).toBeLessThan(255);
    expect(cleanSignaturePixels(stronger, 1, 1, 100)).toBeNull();
  });

  it('keeps fully transparent pixels transparent and does not increase partial opacity', () => {
    const pixels = new Uint8ClampedArray([0, 0, 0, 0, 0, 0, 0, 100, 30, 100, 180, 80]);
    expect(cleanSignaturePixels(pixels, 3, 1, 20)).toEqual({ x: 1, y: 0, width: 2, height: 1 });
    expect(pixels[3]).toBe(0);
    expect(pixels[7]).toBe(100);
    expect(pixels[11]).toBeLessThanOrEqual(80);
    expect(pixels[11]).toBeGreaterThan(0);
  });

  it('returns null for a blank image instead of an empty result', () => {
    expect(cleanSignaturePixels(new Uint8ClampedArray([255, 255, 255, 255]), 1, 1, 35)).toBeNull();
  });
});

describe('paddedSignatureBounds', () => {
  it('pads the crop while staying within source bounds', () => {
    expect(paddedSignatureBounds({ x: 1, y: 2, width: 6, height: 6 }, 20, 20))
      .toEqual({ x: 0, y: 0, width: 11, height: 12 });
    expect(paddedSignatureBounds({ x: 18, y: 18, width: 2, height: 2 }, 20, 20))
      .toEqual({ x: 14, y: 14, width: 6, height: 6 });
  });
});

describe('signatureOutputSize', () => {
  it('preserves small image dimensions', () => {
    expect(signatureOutputSize(800, 400)).toEqual({ width: 800, height: 400, downscaled: false });
  });

  it('bounds accepted large images by side and pixel limits', () => {
    const result = signatureOutputSize(5000, 4000);
    expect(result.downscaled).toBe(true);
    expect(result.width).toBeLessThanOrEqual(3072);
    expect(result.width * result.height).toBeLessThanOrEqual(6_000_000);
    expect(result.width / result.height).toBeCloseTo(1.25, 2);
  });

  it('rejects an overlarge or invalid decoded image', () => {
    expect(() => signatureOutputSize(8000, 5000)).toThrow(/too large/i);
    expect(() => signatureOutputSize(0, 400)).toThrow(/invalid/i);
  });
});

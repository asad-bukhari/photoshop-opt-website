import { describe, expect, it } from 'vitest';
import { fitFpscSize, getFpscCrop, isFpscPhotoSize, FPSC_TARGET_BYTES } from './fpscPhoto';

describe('FPSC photo byte limit', () => {
  it('uses a conservative decimal byte limit and safe target', () => {
    expect(FPSC_TARGET_BYTES).toBe(29_000);
    expect(isFpscPhotoSize(29_000)).toBe(true);
    expect(isFpscPhotoSize(29_999)).toBe(true);
    expect(isFpscPhotoSize(30_000)).toBe(false);
    expect(isFpscPhotoSize(30 * 1024)).toBe(false);
    expect(isFpscPhotoSize(0)).toBe(false);
    expect(isFpscPhotoSize(-1)).toBe(false);
    expect(isFpscPhotoSize(Number.NaN)).toBe(false);
    expect(isFpscPhotoSize(1.5)).toBe(false);
  });
});

describe('FPSC optional photo framing', () => {
  it('preserves the original framing by default', () => {
    expect(getFpscCrop(1800, 1200, 'keep')).toEqual({ sx: 0, sy: 0, sw: 1800, sh: 1200 });
  });

  it('crops to a 7:9 portrait without inventing a mandatory output dimension', () => {
    const crop = getFpscCrop(1600, 900, 'portrait');
    expect(crop).toEqual({ sx: 450, sy: 0, sw: 700, sh: 900 });
    expect(getFpscCrop(1600, 900, 'portrait', -1).sx).toBe(0);
    expect(getFpscCrop(1600, 900, 'portrait', 1).sx).toBe(900);
    expect(getFpscCrop(700, 1800, 'portrait', 0, 1).sy).toBe(900);
  });

  it('preserves aspect ratio while downscaling and does not upscale', () => {
    expect(fitFpscSize(1800, 1200, 1200)).toEqual({ width: 1200, height: 800 });
    expect(fitFpscSize(350, 450, 1200)).toEqual({ width: 350, height: 450 });
    expect(fitFpscSize(1, 2000, 128)).toEqual({ width: 1, height: 128 });
  });

  it('rejects invalid image dimensions', () => {
    expect(() => getFpscCrop(0, 100, 'keep')).toThrow();
    expect(() => fitFpscSize(100, Number.NaN, 1200)).toThrow();
    expect(() => fitFpscSize(100, 100, 0)).toThrow();
  });
});

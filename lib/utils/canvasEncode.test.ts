import { describe, expect, it } from 'vitest';
import { estimateDataUrlSize, strictByteLimit } from './canvasEncode';

describe('estimateDataUrlSize', () => {
  it('estimates decoded bytes from the base64 payload', () => {
    expect(estimateDataUrlSize('data:image/jpeg;base64,AAAA')).toBe(3);
    expect(estimateDataUrlSize('data:image/jpeg;base64,')).toBe(0);
  });
});

it('counts actual bytes without Base64 padding', () => {
  expect(estimateDataUrlSize('data:image/jpeg;base64,YQ==')).toBe(1);
  expect(estimateDataUrlSize('data:image/jpeg;base64,YWI=')).toBe(2);
});

it.each([20, 50, 100, 37])('requires fewer than %i decimal KB', kb => {
  const max = strictByteLimit(kb);
  expect([-1, 0, 1].map(delta => kb * 1000 + delta <= max)).toEqual([true, false, false]);
});

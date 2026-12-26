import { expect, it } from 'vitest';
import { coordinates, stampDimensions, stampLines } from './photoStamp';

it('keeps coordinates optional but requires a complete pair', () => {
  expect(coordinates(' ', '')).toBe('');
  expect(coordinates('0', '')).toBeNull();
  expect(coordinates('', '-1')).toBeNull();
});

it('labels hemispheres, zero and inclusive limits', () => {
  expect(coordinates('-90', '180')).toBe('90.000000° S   180.000000° E');
  expect(coordinates('0', '-180')).toBe('0.000000° N   180.000000° W');
});

it('rejects invalid angles and non-decimal input', () => {
  for (const pair of [['-91','0'], ['1','180.01'], ['3e1','4'], ['NaN','2'], ['0','0x10']]) {
    expect(coordinates(pair[0], pair[1])).toBeNull();
  }
});

it('fits both orientations without enlarging smaller pictures', () => {
  expect(stampDimensions(6000, 3000)).toEqual([4096, 2048]);
  expect(stampDimensions(3000, 6000)).toEqual([2048, 4096]);
  expect(stampDimensions(320, 640)).toEqual([320, 640]);
});

it('only includes supplied details', () => {
  expect(stampLines({address:' Lahore ', latitude:'', longitude:'', date:'', time:'12:00',
    color:'white', size:3, opacity:60, layout:'Banner'})).toEqual(['Lahore', '12:00']);
});

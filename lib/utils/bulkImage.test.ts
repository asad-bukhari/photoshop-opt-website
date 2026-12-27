import { expect, it } from 'vitest';
import { unzipSync } from 'fflate';
import type { BulkImageOutput, BulkImageResult, BulkImageSettings } from '@/lib/types';
import { batchFilename, byteLimit, defaultBatch, markBox, outputDimensions, readPreset, savePreset, settingsError, zipEligible } from './bulkImage';
import { imageZip, runImageBatch } from './bulkImageCanvas';
import { requireTool } from '@/lib/data/tools';
import { buildToolSchema } from './toolSchema';

const settings: BulkImageSettings = { ...defaultBatch, width: 400, height: 300 };
const files = ['a.png', 'b.png', 'c.png'].map(name => new File(['test'], name));
function output(over = false): BulkImageOutput {
  return { blob: new Blob(['image']), width: 400, height: 200, sourceWidth: 800, sourceHeight: 400, over };
}

it('fits proportionally, never upscales in fit mode and supports exact crops', () => {
  expect(outputDimensions(800, 400, settings)).toEqual({ width: 400, height: 200 });
  expect(outputDimensions(100, 200, settings)).toEqual({ width: 100, height: 200 });
  expect(outputDimensions(800, 400, { ...settings, resize: 'crop' })).toEqual({ width: 400, height: 300 });
  expect(outputDimensions(800, 400, { ...settings, resize: 'original' })).toEqual({ width: 800, height: 400 });
  expect(() => outputDimensions(6000, 6000, { ...settings, resize: 'original' })).toThrow(/16 megapixels/);
});

it('positions landscape and portrait watermarks inside every corner and center', () => {
  for (const position of ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'center'] as const) {
    for (const aspect of [0.01, 1, 100]) {
      const { x, y, width, height } = markBox(400, 120, aspect, { ...settings, position });
      expect(x).toBeGreaterThanOrEqual(0);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(x + width).toBeLessThanOrEqual(400);
      expect(y + height).toBeLessThanOrEqual(120);
      expect(width / height).toBeCloseTo(aspect);
      if (position === 'center') expect(x + width / 2).toBeCloseTo(200);
    }
  }
});

it('keeps private content out of versioned presets and rejects invalid imports', () => {
  const extra = { ...settings, text: 'private', logo: 'private', files: ['private'] };
  const raw = savePreset(extra);
  expect(raw).not.toContain('private');
  expect(readPreset(raw)).toEqual(settings);
  for (const patch of [{ scale: 0 }, { target: -1 }, { width: 2.5 }, { quality: 101 },
    { format: 'avif' }, { text: 'extra' }, { position: 'unknown' }, { resize: 'manual' }]) {
    expect(() => readPreset(JSON.stringify({ version: 1, settings: { ...settings, ...patch } }))).toThrow();
  }
  expect(() => readPreset(JSON.stringify({ version: 2, settings }))).toThrow();
  expect(() => readPreset('bad')).toThrow();
});

it('uses safe, unique names with verified output dimensions and extensions', () => {
  const used = new Set<string>();
  const name = (input: string, pattern = '{name}') => batchFilename(input, 2, 400, 200, { ...settings, pattern }, used);
  expect(name('Photo.png')).toBe('Photo.jpg');
  expect(name('photo.webp')).toBe('photo-2.jpg');
  expect(name('../evil.png')).toBe('_evil.jpg');
  expect(name('con.png')).toBe('_con.jpg');
  expect(name('pic.avif', '{name}-{index}-{width}x{height}')).toBe('pic-03-400x200.jpg');
  expect(settingsError({ ...settings, pattern: '../{name}' })).toBeTruthy();
  expect(settingsError({ ...settings, pattern: '{unknown}' })).toBeTruthy();
});

it('uses strict decimal limits for lossy formats and none for fixed quality or PNG', () => {
  const target = { ...settings, compression: 'target' as const, target: 20 };
  expect(byteLimit(target)).toBe(19999);
  expect(byteLimit({ ...target, format: 'webp' })).toBe(19999);
  expect(byteLimit({ ...target, format: 'png' })).toBeNull();
  expect(byteLimit(settings)).toBeNull();
});

it('isolates failed files and omits both failed and oversized results from ZIP', async () => {
  const results: BulkImageResult[] = [];
  await runImageBatch(files, settings, new AbortController().signal, async file => {
    if (file === files[0]) throw new Error('invalid');
    return output(file === files[1]);
  }, item => results.push(item));
  expect(results[0]).toEqual({ error: 'invalid' });
  expect(results.map(zipEligible)).toEqual([false, false, true]);
  const archive = unzipSync(new Uint8Array(await (await imageZip(results)).arrayBuffer()));
  expect(Object.keys(archive)).toEqual(['c-03.jpg']);
  expect(new TextDecoder().decode(archive['c-03.jpg'])).toBe('image');
});

it('retains completed files and never publishes a canceled encoding', async () => {
  const controller = new AbortController();
  const results: BulkImageResult[] = [];
  await expect(runImageBatch(files, settings, controller.signal, async file => {
    if (file === files[1]) controller.abort();
    return output();
  }, item => results.push(item))).rejects.toMatchObject({ name: 'AbortError' });
  expect(results).toHaveLength(1);
  expect(results[0]).toMatchObject({ name: 'a-01.jpg' });
});

it('leaves free compressor metadata intact and distinguishes the Pro workspace', () => {
  expect(buildToolSchema(requireTool('image-compressor'))[0]).toMatchObject({ isAccessibleForFree: true });
  const [preview] = buildToolSchema(requireTool('bulk-image-processor'));
  expect(preview).toMatchObject({ '@type': 'WebPage' });
  expect(preview).not.toHaveProperty('offers');
  expect(preview).not.toHaveProperty('isAccessibleForFree');
});

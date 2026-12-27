import type { BulkImageSettings, BulkImageResult } from '@/lib/types';
import { getConvertExtension } from './imageConvert';
import { strictByteLimit } from './canvasEncode';
import { MAX_OUTPUT_DIMENSION } from './photoResizer';

export const defaultBatch: BulkImageSettings = {
  resize: 'fit', width: 1600, height: 1600,
  format: 'jpeg', compression: 'quality', quality: 85, target: 100,
  watermark: 'none', position: 'bottom-right', scale: 25, opacity: 75,
  pattern: '{name}-{index}'
};

function within(n: number, max: number) {
  return Number.isInteger(n) && n >= 1 && n <= max;
}

export function settingsError(s: BulkImageSettings) {
  if (!['original', 'fit', 'crop'].includes(s.resize) || !['jpeg', 'png', 'webp'].includes(s.format) ||
    !['none', 'text', 'logo'].includes(s.watermark) || !['target', 'quality'].includes(s.compression) ||
    !['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'].includes(s.position)) return 'Unknown preset option.';
  if (!within(s.width, MAX_OUTPUT_DIMENSION) || !within(s.height, MAX_OUTPUT_DIMENSION)) return 'Use whole dimensions from 1 to 6,000 pixels.';
  if (!within(s.quality, 100) || s.quality < 30 || !within(s.target, 10240)) return 'Use 30–100% quality and a target from 1 to 10,240 KB.';
  if (!within(s.scale, 80) || !within(s.opacity, 100)) return 'Use watermark scale 1–80% and opacity 1–100%.';
  if (typeof s.pattern !== 'string' || !s.pattern.trim() || s.pattern.length > 100 ||
    /[{}<>:"/\\|?*\x00-\x1f]/.test(s.pattern.replace(/\{(name|index|width|height)\}/g, ''))) return 'Use a valid pattern with the listed placeholders and no path separators.';
  return '';
}

export function readPreset(raw: string): BulkImageSettings {
  const data = JSON.parse(raw);
  if (data?.version !== 1 || !data.settings || Object.keys(data.settings).length !== Object.keys(defaultBatch).length ||
    Object.keys(defaultBatch).some(key => !Object.hasOwn(data.settings, key)) || settingsError(data.settings)) {
    throw new Error('Invalid image preset.');
  }
  return data.settings;
}

export function savePreset(settings: BulkImageSettings) {
  const safe = Object.fromEntries(Object.keys(defaultBatch).map(key => [key, settings[key as keyof BulkImageSettings]]));
  return JSON.stringify({ version: 1, settings: safe }, null, 2);
}

export function outputDimensions(w: number, h: number, s: BulkImageSettings) {
  const ratio = s.resize === 'fit' ? Math.min(1, s.width / w, s.height / h) : 1;
  const width = s.resize === 'crop' ? s.width : Math.max(1, Math.round(w * ratio));
  const height = s.resize === 'crop' ? s.height : Math.max(1, Math.round(h * ratio));
  if (Math.max(width, height) > MAX_OUTPUT_DIMENSION || width * height > 16_000_000) {
    throw new Error('Output exceeds 6,000 px per side or 16 megapixels. Choose smaller bounds.');
  }
  return { width, height };
}

export function markBox(w: number, h: number, aspect: number, s: BulkImageSettings) {
  const margin = Math.min(w, h) * 0.04;
  const width = Math.min(w * s.scale / 100, h * 0.8 * aspect);
  const height = width / aspect;
  const x = s.position === 'center' ? (w - width) / 2 : s.position.endsWith('left') ? margin : w - width - margin;
  const y = s.position === 'center' ? (h - height) / 2 : s.position.startsWith('top') ? margin : h - height - margin;
  return { x, y, width, height };
}

export function batchFilename(input: string, index: number, width: number, height: number, s: BulkImageSettings, used: Set<string>) {
  const tokens: Record<string, string> = {
    name: input.replace(/\.[^.]+$/, ''), index: String(index + 1).padStart(2, '0'),
    width: String(width), height: String(height)
  };
  const stem = s.pattern.replace(/\{(\w+)\}/g, (_, token: string) => tokens[token])
    .normalize('NFKC').replace(/[<>:"/\\|?*\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g, '_')
    .replace(/^[. ]+|[. ]+$/g, '');
  let base = Array.from(stem).slice(0, 58).join('').replace(/[. ]+$/, '') || 'image';
  if (/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(base)) base = '_' + base;
  const extension = '.' + getConvertExtension(s.format);
  let name = base + extension;
  for (let n = 2; used.has(name.toLowerCase()); n++) name = base + '-' + n + extension;
  used.add(name.toLowerCase());
  return name;
}

export function byteLimit(s: BulkImageSettings) {
  return s.compression === 'target' && s.format !== 'png' ? strictByteLimit(s.target) : null;
}

export function zipEligible(result: BulkImageResult): result is Exclude<BulkImageResult, { error: string }> {
  return 'blob' in result && !result.over;
}

import type { BulkImageOutput, BulkImageResult, BulkImageSettings } from '@/lib/types';
import { batchFilename, byteLimit, markBox, outputDimensions, settingsError, zipEligible } from './bulkImage';
import { getConvertMimeType } from './imageConvert';
import { loadImageFile } from './loadImage';
import { computeSourceCrop } from './photoResizer';

export const inputTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

export async function openBatchImage(file: File, logo = false) {
  if (!inputTypes.includes(file.type)) throw new Error('Unsupported file. Choose JPG, PNG, WebP or AVIF.');
  if (file.size > (logo ? 5_000_000 : 20_000_000)) throw new Error(logo ? 'Logo exceeds 5 MB.' : 'Input exceeds 20 MB.');
  const image = await loadImageFile(file);
  const pixels = image.naturalWidth * image.naturalHeight;
  if (!pixels || pixels > (logo ? 4_000_000 : 32_000_000)) {
    image.removeAttribute('src');
    throw new Error(logo ? 'Use a logo up to 4 megapixels.' : 'Use an image up to 32 megapixels.');
  }
  return image;
}

function drawMark(ctx: CanvasRenderingContext2D, s: BulkImageSettings, text: string, logo?: HTMLImageElement) {
  if (s.watermark === 'none') return;
  const { width, height } = ctx.canvas;
  ctx.save();
  ctx.globalAlpha = s.opacity / 100;
  if (s.watermark === 'logo') {
    if (!logo) throw new Error('Select your logo again.');
    const box = markBox(width, height, logo.naturalWidth / logo.naturalHeight, s);
    ctx.drawImage(logo, box.x, box.y, box.width, box.height);
  } else {
    if (!text.trim()) throw new Error('Enter watermark text.');
    ctx.font = 'bold 100px sans-serif';
    const measured = ctx.measureText(text).width;
    if (!measured) throw new Error('Choose visible watermark text.');
    const box = markBox(width, height, measured / 120, s);
    ctx.translate(box.x, box.y + box.height / 2);
    ctx.scale(box.width / measured, box.height / 120);
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'black';
    ctx.fillStyle = 'white';
    ctx.strokeText(text, 0, 0);
    ctx.fillText(text, 0, 0);
  }
  ctx.restore();
}

async function encode(canvas: HTMLCanvasElement, s: BulkImageSettings, signal: AbortSignal) {
  const mime = getConvertMimeType(s.format);
  const limit = byteLimit(s);
  const attempt = async (quality: number) => {
    signal.throwIfAborted();
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, mime, quality));
    if (!blob?.size || blob.type !== mime) throw new Error('Browser could not encode this format. Try JPG or PNG.');
    return blob;
  };
  if (limit === null) return attempt(s.quality / 100);
  let low = 0.05;
  let high = 1;
  let best = await attempt(low);
  if (best.size > limit) return best;
  for (let i = 0; i < 8; i++) {
    const q = (low + high) / 2;
    const blob = await attempt(q);
    if (blob.size <= limit) {
      best = blob;
      low = q;
    } else high = q;
  }
  return best;
}

export async function processBatchImage(file: File, s: BulkImageSettings, text: string,
  signal: AbortSignal, logo?: HTMLImageElement): Promise<BulkImageOutput> {
  const image = await openBatchImage(file);
  const canvas = document.createElement('canvas');
  try {
    signal.throwIfAborted();
    const sourceWidth = image.naturalWidth;
    const sourceHeight = image.naturalHeight;
    const { width, height } = outputDimensions(sourceWidth, sourceHeight, s);
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable. Try smaller dimensions.');
    if (s.format === 'jpeg') {
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, width, height);
    }
    ctx.imageSmoothingQuality = 'high';
    const crop = computeSourceCrop(sourceWidth, sourceHeight, width, height, s.resize === 'crop' ? 'fill' : 'fit', 1, 0, 0);
    ctx.drawImage(image, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, width, height);
    drawMark(ctx, s, text, logo);
    const blob = await encode(canvas, s, signal);
    signal.throwIfAborted();
    const decoded = await loadImageFile(new File([blob], 'output', { type: blob.type }));
    const matches = decoded.naturalWidth === width && decoded.naturalHeight === height;
    decoded.removeAttribute('src');
    if (!matches) throw new Error('Encoded pixel dimensions did not match.');
    const limit = byteLimit(s);
    return { blob, width, height, sourceWidth, sourceHeight, over: limit !== null && blob.size > limit };
  } finally {
    image.removeAttribute('src');
    canvas.width = canvas.height = 0;
  }
}

export async function runImageBatch(files: File[], settings: BulkImageSettings, signal: AbortSignal,
  process: (file: File) => Promise<BulkImageOutput>, publish: (result: BulkImageResult) => void) {
  const issue = settingsError(settings);
  if (issue) throw new Error(issue);
  const used = new Set<string>();
  let total = 0;
  for (const [index, file] of files.entries()) {
    signal.throwIfAborted();
    let result: BulkImageResult;
    try {
      const output = await process(file);
      if (total + output.blob.size > 50_000_000) throw new Error('Batch output would exceed 50 MB. Retry in a smaller batch.');
      total += output.blob.size;
      const name = batchFilename(file.name, index, output.width, output.height, settings, used);
      result = { ...output, name };
    } catch (error) {
      result = { error: error instanceof Error ? error.message : 'Could not process this image.' };
    }
    signal.throwIfAborted();
    publish(result);
    await new Promise(resolve => setTimeout(resolve, 0));
  }
}

export async function imageZip(results: BulkImageResult[]) {
  const { zipSync } = await import('fflate');
  const entries: Record<string, Uint8Array> = Object.create(null);
  for (const item of results.filter(zipEligible)) entries[item.name] = new Uint8Array(await item.blob.arrayBuffer());
  return new Blob([zipSync(entries, { level: 0 }).slice()], { type: 'application/zip' });
}

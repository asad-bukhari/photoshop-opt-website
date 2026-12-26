import { computeSourceCrop, type SourceCrop } from './photoResizer';

export const FPSC_MAX_BYTES = 30_000;
export const FPSC_TARGET_BYTES = 29_000;
export const FPSC_MAX_INPUT_BYTES = 15 * 1024 * 1024;
export const FPSC_MAX_INPUT_PIXELS = 32_000_000;

export type FpscFraming = 'keep' | 'portrait';

export interface FpscPhotoResult {
  blob: Blob;
  width: number;
  height: number;
}

export function isFpscPhotoSize(bytes: number): boolean {
  return Number.isSafeInteger(bytes) && bytes > 0 && bytes < FPSC_MAX_BYTES;
}

export function getFpscCrop(
  width: number,
  height: number,
  framing: FpscFraming,
  offsetX = 0,
  offsetY = 0
): SourceCrop {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
    throw new Error('The image has invalid dimensions.');
  }
  if (framing === 'keep') return { sx: 0, sy: 0, sw: width, sh: height };
  return computeSourceCrop(
    width,
    height,
    7,
    9,
    'fill',
    1,
    Number.isFinite(offsetX) ? offsetX : 0,
    Number.isFinite(offsetY) ? offsetY : 0
  );
}

export function fitFpscSize(
  width: number,
  height: number,
  maxSide: number
): { width: number; height: number } {
  if (![width, height, maxSide].every(Number.isFinite) || width < 1 || height < 1 || maxSide < 1) {
    throw new Error('The image has invalid dimensions.');
  }
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale))
  };
}

function jpegBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== 'image/jpeg' || blob.size < 1) {
        reject(new Error('This browser could not encode a valid JPEG.'));
      } else {
        resolve(blob);
      }
    }, 'image/jpeg', quality);
  });
}

async function findBestJpeg(canvas: HTMLCanvasElement): Promise<Blob | null> {
  const highQuality = await jpegBlob(canvas, 0.95);
  if (highQuality.size <= FPSC_TARGET_BYTES) return highQuality;

  const lowQuality = await jpegBlob(canvas, 0.35);
  if (lowQuality.size > FPSC_TARGET_BYTES) return null;

  let best = lowQuality;
  let lo = 0.35;
  let hi = 0.95;
  for (let i = 0; i < 7; i++) {
    const quality = (lo + hi) / 2;
    const encoded = await jpegBlob(canvas, quality);
    if (encoded.size <= FPSC_TARGET_BYTES) {
      best = encoded;
      lo = quality;
    } else {
      hi = quality;
    }
  }
  return best;
}

export async function prepareFpscPhoto(
  image: HTMLImageElement,
  framing: FpscFraming = 'keep',
  offsetX = 0,
  offsetY = 0
): Promise<FpscPhotoResult> {
  const sourceWidth = image.naturalWidth;
  const sourceHeight = image.naturalHeight;
  if (sourceWidth * sourceHeight > FPSC_MAX_INPUT_PIXELS) {
    throw new Error('This photo is larger than 32 megapixels. Resize it or choose a smaller image first.');
  }

  const crop = getFpscCrop(sourceWidth, sourceHeight, framing, offsetX, offsetY);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is unavailable in this browser.');

  try {
    let maxSide = 1200;
    for (;;) {
      const output = fitFpscSize(crop.sw, crop.sh, maxSide);
      canvas.width = output.width;
      canvas.height = output.height;
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, output.width, output.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, output.width, output.height);

      const blob = await findBestJpeg(canvas);
      if (blob && isFpscPhotoSize(blob.size)) {
        return { blob, width: output.width, height: output.height };
      }

      if (Math.max(output.width, output.height) <= 128 || maxSide <= 128) break;
      maxSide = Math.max(128, Math.floor(Math.min(maxSide, Math.max(output.width, output.height)) * 0.8));
    }
    throw new Error('This image could not reach the safe size target. Try a simpler or smaller passport-style photo.');
  } finally {
    canvas.width = 1;
    canvas.height = 1;
  }
}

import { ImageOptimizationOptions, ProcessedImageItem, SocialPreset } from '../types';
import { revokeObjectUrl } from './objectUrls';
import { estimateDataUrlSize, strictByteLimit, tuneToTarget } from './canvasEncode';

const EXTENSION_MAP: Record<string, string> = {
  jpeg: 'jpg',
  webp: 'webp',
  png: 'png',
  avif: 'avif'
};

function renderToCanvas(img: HTMLImageElement, width: number, height: number, preset: SocialPreset): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (preset !== 'original') {
    const scale = Math.max(width / img.width, height / img.height);
    const x = width / 2 - (img.width / 2) * scale;
    const y = height / 2 - (img.height / 2) * scale;
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  } else {
    ctx.drawImage(img, 0, 0, width, height);
  }

  return canvas;
}

export async function processImageFile(
  file: File,
  options: ImageOptimizationOptions,
  onProgress?: (progress: number) => void,
  reduceFurther = false
): Promise<ProcessedImageItem> {
  const startTime = performance.now();
  const id = Math.random().toString(36).substring(2, 9);

  if (onProgress) onProgress(15);

  return new Promise((resolve, reject) => {
    const img = new Image();
    const originalUrl = URL.createObjectURL(file);

    img.onload = async () => {
      if (onProgress) onProgress(45);

      try {
        let targetWidth = img.width;
        let targetHeight = img.height;

        if (options.preset === 'instagram-square') {
          targetWidth = 1080;
          targetHeight = 1080;
        } else if (options.preset === 'instagram-story') {
          targetWidth = 1080;
          targetHeight = 1920;
        } else if (options.preset === 'linkedin-banner') {
          targetWidth = 1584;
          targetHeight = 396;
        } else if (options.preset === 'passport-photo') {
          targetWidth = 600;
          targetHeight = 600;
        } else if (options.preset === 'ecommerce-thumbnail') {
          targetWidth = 800;
          targetHeight = 800;
        } else if (options.maxWidth || options.maxHeight) {
          const maxW = options.maxWidth || img.width;
          const maxH = options.maxHeight || img.height;
          const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
          targetWidth = Math.round(img.width * ratio);
          targetHeight = Math.round(img.height * ratio);
        }

        if (onProgress) onProgress(75);

        const targetBytes = strictByteLimit(options.targetSizeKB);

        let mimeType = 'image/jpeg';
        if (options.format === 'webp') mimeType = 'image/webp';
        else if (options.format === 'png') mimeType = 'image/png';
        else if (options.format === 'avif') mimeType = 'image/webp';

        let optimizedDataUrl: string;
        let optimizedWidth = targetWidth;
        let optimizedHeight = targetHeight;

        if (options.format === 'png') {
          optimizedDataUrl = renderToCanvas(img, targetWidth, targetHeight, options.preset).toDataURL('image/png', 1);
        } else {
          const minDimension = reduceFurther ? 1 : 32;
          const shrinkFactor = 0.85;
          let width = targetWidth;
          let height = targetHeight;
          let bestDataUrl = '';

          for (;;) {
            const canvas = renderToCanvas(img, width, height, options.preset);
            const result = tuneToTarget(canvas, mimeType, targetBytes);
            bestDataUrl = result.dataUrl;
            if (!result.overTarget && file.size < targetBytes && estimateDataUrlSize(bestDataUrl) > file.size) {
              const smaller = tuneToTarget(canvas, mimeType, file.size);
              if (!smaller.overTarget) bestDataUrl = smaller.dataUrl;
            }

            if (!result.overTarget) {
              optimizedWidth = width;
              optimizedHeight = height;
              break;
            }

            if (Math.max(width, height) <= minDimension) {
              optimizedWidth = width;
              optimizedHeight = height;
              break;
            }

            width = Math.max(1, Math.floor(width * shrinkFactor));
            height = Math.max(1, Math.floor(height * shrinkFactor));
          }

          optimizedDataUrl = bestDataUrl;
        }

        if (!optimizedDataUrl.startsWith('data:' + mimeType + ';base64,')) {
          throw new Error('Image encoding failed');
        }
        const optimizedSize = estimateDataUrlSize(optimizedDataUrl);
        const originalSize = file.size;

        const savedBytes = Math.max(0, originalSize - optimizedSize);
        const savedPercentage = Math.round((savedBytes / originalSize) * 100 * 10) / 10;
        const endTime = performance.now();

        if (onProgress) onProgress(100);

        resolve({
          id,
          name:
            file.name.replace(/\.[^/.]+$/, '') +
            `_opt.${EXTENSION_MAP[options.format] || options.format}`,
          originalSize,
          optimizedSize,
          savedBytes,
          savedPercentage,
          originalWidth: img.width,
          originalHeight: img.height,
          optimizedWidth,
          optimizedHeight,
          originalDataUrl: originalUrl,
          optimizedDataUrl,
          format: options.format,
          processingTimeMs: Math.round(endTime - startTime),
          status: 'completed',
          progress: 100
        });
      } catch (err) {
        revokeObjectUrl(originalUrl);
        reject(err);
      }
    };

    img.onerror = () => {
      revokeObjectUrl(originalUrl);
      reject(new Error('Failed to load image file. Please upload a valid image (JPEG, PNG, WebP).'));
    };

    img.src = originalUrl;
  });
}

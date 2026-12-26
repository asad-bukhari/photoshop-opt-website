export type SignatureFormat = 'png' | 'jpeg';

export interface SignatureBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SignatureResult {
  blob: Blob;
  width: number;
  height: number;
  downscaled: boolean;
}

export const MAX_SIGNATURE_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_SIGNATURE_SOURCE_PIXELS = 32_000_000;

export function signatureOutputSize(sourceWidth: number, sourceHeight: number): {
  width: number;
  height: number;
  downscaled: boolean;
} {
  if (!Number.isFinite(sourceWidth) || !Number.isFinite(sourceHeight) || sourceWidth < 1 || sourceHeight < 1) {
    throw new Error('The image has invalid dimensions.');
  }
  if (sourceWidth * sourceHeight > MAX_SIGNATURE_SOURCE_PIXELS) {
    throw new Error('This image is too large to process safely. Choose an image under 32 megapixels.');
  }

  const scale = Math.min(1, 3072 / Math.max(sourceWidth, sourceHeight), Math.sqrt(6_000_000 / (sourceWidth * sourceHeight)));
  return {
    width: Math.max(1, Math.floor(sourceWidth * scale)),
    height: Math.max(1, Math.floor(sourceHeight * scale)),
    downscaled: scale < 1
  };
}

export function cleanSignaturePixels(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  strength: number
): SignatureBounds | null {
  if (width <= 0 || height <= 0 || pixels.length !== width * height * 4) {
    throw new Error('Invalid pixel buffer.');
  }
  const safeStrength = Number.isFinite(strength) ? Math.min(100, Math.max(0, strength)) : 35;
  const cutoff = Math.round(4 + safeStrength * 1.25);
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let index = 0; index < pixels.length; index += 4) {
    const red = pixels[index];
    const green = pixels[index + 1];
    const blue = pixels[index + 2];
    const originalAlpha = pixels[index + 3];
    const darkness = 255 - Math.min(red, green, blue);
    const amount = Math.max(0, (darkness - cutoff) / (255 - cutoff));
    const alpha = originalAlpha === 255
      ? Math.round(amount * 255)
      : Math.round(originalAlpha * (darkness ? Math.min(1, amount * 255 / darkness) : 0));

    if (alpha === 0) {
      pixels[index] = 0;
      pixels[index + 1] = 0;
      pixels[index + 2] = 0;
    } else if (originalAlpha === 255 && darkness > 0) {
      pixels[index] = Math.round(255 - (255 - red) * 255 / darkness);
      pixels[index + 1] = Math.round(255 - (255 - green) * 255 / darkness);
      pixels[index + 2] = Math.round(255 - (255 - blue) * 255 / darkness);
    }
    pixels[index + 3] = alpha;

    if (alpha > 0) {
      const position = index / 4;
      const x = position % width;
      const y = Math.floor(position / width);
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }

  return maxX < 0 ? null : { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

export function paddedSignatureBounds(bounds: SignatureBounds, width: number, height: number): SignatureBounds {
  const margin = Math.max(4, Math.min(32, Math.round(Math.max(bounds.width, bounds.height) * 0.02)));
  const x = Math.max(0, bounds.x - margin);
  const y = Math.max(0, bounds.y - margin);
  const right = Math.min(width, bounds.x + bounds.width + margin);
  const bottom = Math.min(height, bounds.y + bounds.height + margin);
  return { x, y, width: right - x, height: bottom - y };
}

export async function cleanupSignature(
  image: HTMLImageElement,
  strength: number,
  trim: boolean,
  format: SignatureFormat
): Promise<SignatureResult> {
  const size = signatureOutputSize(image.naturalWidth || image.width, image.naturalHeight || image.height);
  const canvas = document.createElement('canvas');
  canvas.width = size.width;
  canvas.height = size.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('This browser could not create an image preview.');

  let output: HTMLCanvasElement | null = null;
  try {
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, 0, 0, size.width, size.height);
    const data = context.getImageData(0, 0, size.width, size.height);
    const inkBounds = cleanSignaturePixels(data.data, size.width, size.height, strength);
    if (!inkBounds) throw new Error('No visible ink remains. Lower the cleanup strength or use a clearer photo.');
    context.putImageData(data, 0, 0);

    const bounds = trim
      ? paddedSignatureBounds(inkBounds, size.width, size.height)
      : { x: 0, y: 0, width: size.width, height: size.height };
    output = document.createElement('canvas');
    output.width = bounds.width;
    output.height = bounds.height;
    const outputContext = output.getContext('2d');
    if (!outputContext) throw new Error('This browser could not prepare the image.');
    if (format === 'jpeg') {
      outputContext.fillStyle = 'white';
      outputContext.fillRect(0, 0, bounds.width, bounds.height);
    }
    outputContext.drawImage(canvas, bounds.x, bounds.y, bounds.width, bounds.height, 0, 0, bounds.width, bounds.height);

    const mime = format === 'png' ? 'image/png' : 'image/jpeg';
    const finalCanvas = output;
    const blob = await new Promise<Blob>((resolve, reject) => {
      finalCanvas.toBlob(
        (value) => value && value.type === mime ? resolve(value) : reject(new Error('The selected image format could not be exported.')),
        mime,
        format === 'jpeg' ? 0.94 : undefined
      );
    });
    return { blob, width: bounds.width, height: bounds.height, downscaled: size.downscaled };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    if (output) {
      output.width = 0;
      output.height = 0;
    }
  }
}

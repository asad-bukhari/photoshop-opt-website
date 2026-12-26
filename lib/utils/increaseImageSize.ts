export const MAX_GROWTH_BYTES = 10_000_000;
export const MAX_GROWTH_PIXELS = 24_000_000;
const MAX_COMMENT_BYTES = 65_537;
const MIN_COMMENT_BYTES = 4;

export function targetKbToBytes(value: string): number {
  const match = value.trim().match(/^([0-9]+)(?:\.([0-9]{1,3}))?$/);
  const whole = match ? Number(match[1]) : NaN;
  const fraction = match ? Number((match[2] ?? '').padEnd(3, '0')) : NaN;
  const bytes = whole * 1000 + fraction;
  if (!Number.isSafeInteger(bytes) || bytes < 1000 || bytes > MAX_GROWTH_BYTES) {
    throw new Error('Enter a target from 1 to 10,000 KB, with up to three decimal places.');
  }
  return bytes;
}

export function hasJpegSignature(bytes: Uint8Array): boolean {
  return bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xd8;
}

export function isSupportedGrowthInput(bytes: Uint8Array): boolean {
  return hasJpegSignature(bytes) ||
    (bytes.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((value, index) => bytes[index] === value)) ||
    (bytes.length >= 12 && [0x52, 0x49, 0x46, 0x46].every((value, index) => bytes[index] === value) &&
      [0x57, 0x45, 0x42, 0x50].every((value, index) => bytes[8 + index] === value));
}

function isFrameMarker(marker: number): boolean {
  return marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
}

export function jpegCommentInsertionOffset(bytes: Uint8Array): number {
  const invalid = () => new Error('The file is not a supported single JPEG image, or contains extra data after the JPEG. Convert it to JPG first.');
  if (!hasJpegSignature(bytes)) throw invalid();

  let cursor = 2;
  let hasFrame = false;
  let firstScan = -1;
  let inScan = false;
  while (cursor < bytes.length) {
    if (inScan) {
      if (bytes[cursor] !== 0xff) {
        cursor++;
        continue;
      }
      const start = cursor;
      while (bytes[cursor] === 0xff) cursor++;
      const code = bytes[cursor++];
      if (code === 0x00 || (code >= 0xd0 && code <= 0xd7)) continue;
      cursor = start;
      inScan = false;
    }

    const markerOffset = cursor;
    if (bytes[cursor++] !== 0xff) throw invalid();
    while (bytes[cursor] === 0xff) cursor++;
    const marker = bytes[cursor++];
    if (marker === 0xd9) {
      if (!hasFrame || firstScan < 0 || cursor !== bytes.length) throw invalid();
      return firstScan;
    }
    if (marker === 0x01) continue;
    if (marker === undefined || marker < 0xc0 || marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7)) {
      throw invalid();
    }
    if (cursor + 2 > bytes.length) throw invalid();
    const length = (bytes[cursor] << 8) | bytes[cursor + 1];
    if (length < 2 || cursor + length > bytes.length) throw invalid();
    if (isFrameMarker(marker)) {
      if (length < 8) throw invalid();
      hasFrame = true;
    }
    if (marker === 0xda) {
      if (!hasFrame || length < 6) throw invalid();
      if (firstScan < 0) firstScan = markerOffset;
      inScan = true;
    }
    cursor += length;
  }
  throw invalid();
}

export function enlargeJpeg(bytes: Uint8Array, targetBytes: number): Uint8Array<ArrayBuffer> {
  if (!Number.isSafeInteger(targetBytes) || targetBytes < 1000 || targetBytes > MAX_GROWTH_BYTES) {
    throw new Error('The target must be between 1 and 10,000 KB.');
  }
  const insertionOffset = jpegCommentInsertionOffset(bytes);
  const needed = targetBytes - bytes.length;
  if (needed < 0) throw new Error('The JPEG already exceeds the requested size. Choose a larger target or use the image compressor.');
  if (needed === 0) return new Uint8Array(bytes);
  if (needed < MIN_COMMENT_BYTES) {
    throw new Error('A valid JPEG comment takes at least four bytes. Choose a slightly larger target.');
  }

  const output = new Uint8Array(targetBytes);
  output.set(bytes.subarray(0, insertionOffset));
  let cursor = insertionOffset;
  let remaining = needed;
  let segments = Math.ceil(needed / MAX_COMMENT_BYTES);
  while (segments > 0) {
    const segmentSize = Math.min(MAX_COMMENT_BYTES, remaining - (segments - 1) * MIN_COMMENT_BYTES);
    const markerLength = segmentSize - 2;
    output[cursor] = 0xff;
    output[cursor + 1] = 0xfe;
    output[cursor + 2] = markerLength >> 8;
    output[cursor + 3] = markerLength & 0xff;
    output.fill(0x20, cursor + MIN_COMMENT_BYTES, cursor + segmentSize);
    remaining -= segmentSize;
    cursor += segmentSize;
    segments--;
  }
  output.set(bytes.subarray(insertionOffset), cursor);
  if (output.length !== targetBytes || remaining !== 0) throw new Error('The output size could not be verified.');
  jpegCommentInsertionOffset(output);
  return output;
}

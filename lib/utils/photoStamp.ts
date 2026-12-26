import type { PhotoStamp, LogoPosition } from '@/lib/types';

export function coordinates(lat: string, lon: string) {
  const pair = [lat.trim(), lon.trim()];
  if (!pair.some(Boolean)) return '';
  if (pair.some((n, i) => !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(n) || Math.abs(Number(n)) > (i ? 180 : 90))) return null;
  return pair.map((n, i) => Math.abs(Number(n)).toFixed(6) + '° ' +
    (i ? Number(n) < 0 ? 'W' : 'E' : Number(n) < 0 ? 'S' : 'N')).join('   ');
}

export function stampDimensions(width: number, height: number) {
  const scale = Math.min(1, 4096 / Math.max(width, height));
  return [width, height].map(n => Math.max(1, Math.round(n * scale)));
}

export function stampLines(stamp: PhotoStamp) {
  return [stamp.address.trim(), coordinates(stamp.latitude, stamp.longitude) ?? '',
    [stamp.date, stamp.time].filter(Boolean).join('   ')].filter(Boolean);
}

export function logoBounds(w: number, h: number, width: number, height: number, position: LogoPosition | null) {
  const inset = Math.min(15, Math.floor(Math.min(w, h) / 4));
  const scale = position
    ? Math.min(w * position.size / 100 / Math.max(width, height), h / height)
    : Math.min(1, Math.min(150, w - 2 * inset) / width, Math.min(60, h - 2 * inset) / height);
  const dw = Math.max(1, Math.round(width * scale));
  const dh = Math.max(1, Math.round(height * scale));
  return {
    x: position ? Math.round((w - dw) * position.x / 100) : w - dw - inset,
    y: position ? Math.round((h - dh) * position.y / 100) : inset,
    width: dw, height: dh
  };
}

export function drawStamp(canvas: HTMLCanvasElement, photo: HTMLImageElement, logo: HTMLImageElement | null, stamp: PhotoStamp, position: LogoPosition | null) {
  const [w, h] = stampDimensions(photo.naturalWidth, photo.naturalHeight);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(photo, 0, 0, w, h);
  const lines = stampLines(stamp);
  if (lines.length) drawText(ctx, w, h, lines, stamp);
  if (logo) {
    const box = logoBounds(w, h, logo.naturalWidth, logo.naturalHeight, position);
    ctx.drawImage(logo, box.x, box.y, box.width, box.height);
  }
}

function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, lines: string[], stamp: PhotoStamp) {
  const size = Math.min(w, h) * stamp.size / 100;
  const pad = size * 0.75;
  const margin = stamp.layout === 'Label' ? pad : 0;
  const row = size * 1.35;
  const height = lines.length * row + 2 * pad;
  const y = stamp.layout === 'Top' ? 0 : h - height - margin;
  const left = margin + pad;
  const available = w - left - margin - pad;
  const font = (i: number) => (i === 0 ? 'bold ' : '') + size + 'px sans-serif';
  const textWidth = Math.max(0, ...lines.map((line, i) => {
    ctx.font = font(i);
    return ctx.measureText(line).width;
  }));
  ctx.fillStyle = 'rgba(0, 0, 0, ' + stamp.opacity / 100 + ')';
  ctx.fillRect(margin, y, margin ? left + Math.min(textWidth, available) + pad - margin : w, height);
  ctx.textBaseline = 'middle';
  ctx.fillStyle = stamp.color;
  lines.forEach((line, i) => {
    ctx.font = font(i);
    ctx.fillText(line, left, y + height / 2 + (i - (lines.length - 1) / 2) * row, available);
  });
}

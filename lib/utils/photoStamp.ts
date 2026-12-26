import type { PhotoStamp } from '@/lib/types';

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

export function drawStamp(canvas: HTMLCanvasElement, photo: HTMLImageElement, logo: HTMLImageElement | null, stamp: PhotoStamp) {
  const [w, h] = stampDimensions(photo.naturalWidth, photo.naturalHeight);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(photo, 0, 0, w, h);
  const lines = stampLines(stamp);
  if (!lines.length && !logo) return;
  const size = Math.min(w, h) * stamp.size / 100;
  const pad = size * 0.75;
  const margin = stamp.layout === 'Label' ? pad : 0;
  const row = size * 1.35;
  const height = Math.max(lines.length * row, logo ? size * 2.5 : 0) + 2 * pad;
  const y = stamp.layout === 'Top' ? 0 : h - height - margin;
  const logoScale = logo ? Math.min(w * 0.18 / logo.naturalWidth, (height - 2 * pad) / logo.naturalHeight) : 0;
  const logoWidth = logo ? logoScale * logo.naturalWidth : 0;
  const left = margin + pad + (logo ? logoWidth + pad : 0);
  const available = w - left - margin - pad;
  const font = (i: number) => (i === 0 ? 'bold ' : '') + size + 'px sans-serif';
  const textWidth = Math.max(0, ...lines.map((line, i) => {
    ctx.font = font(i);
    return ctx.measureText(line).width;
  }));
  ctx.fillStyle = 'rgba(0, 0, 0, ' + stamp.opacity / 100 + ')';
  ctx.fillRect(margin, y, margin ? left + Math.min(textWidth, available) + pad - margin : w, height);
  if (logo) {
    const lh = logo.naturalHeight * logoScale;
    ctx.drawImage(logo, margin + pad, y + (height - lh) / 2, logoWidth, lh);
  }
  ctx.textBaseline = 'middle';
  ctx.fillStyle = stamp.color;
  lines.forEach((line, i) => {
    ctx.font = font(i);
    ctx.fillText(line, left, y + height / 2 + (i - (lines.length - 1) / 2) * row, available);
  });
}

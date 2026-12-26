'use client';

import { PrimaryAction } from '@/components/tool/ToolWorkspace';

import { useEffect, useRef, useState } from 'react';
import { Camera, Download, MapPin, RotateCcw } from 'lucide-react';
import { FileDropzone } from '@/components/tool/FileDropzone';
import type { PhotoStamp, LogoPosition } from '@/lib/types';
import { coordinates, drawStamp, logoBounds, stampDimensions, stampLines } from '@/lib/utils/photoStamp';
import { downloadBlob } from '@/lib/utils/download';

const formats = ['image/jpeg', 'image/png', 'image/webp'];
const initial: PhotoStamp = {
  address: '', latitude: '', longitude: '', date: '', time: '',
  size: 3, color: 'white', opacity: 62, layout: 'Banner'
};
const field = 'mt-1 block w-full min-w-0 min-h-11 rounded-lg border border-rule bg-paper-2 px-2 text-base font-normal text-ink';
const button = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-rule px-3 font-semibold text-doc hover:bg-doc-soft focus-within:ring-2';

export function GpsPhotoStampTool() {
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [position, setPosition] = useState<LogoPosition | null>(null);
  const [stamp, setStamp] = useState(initial);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const valid = coordinates(stamp.latitude, stamp.longitude) !== null;
  const filled = !!(stampLines(stamp).length || logo);

  function update(values: Partial<PhotoStamp>) {
    setStamp(current => ({ ...current, ...values }));
  }

  useEffect(() => {
    if (!photo || !canvas.current) return;
    try {
      drawStamp(canvas.current, photo, logo, stamp, position);
      setReady(true);
    } catch {
      setReady(false);
      setError('Could not draw this image. Try a smaller photo.');
    }
  }, [photo, logo, stamp, position]);

  async function restoreLogo() {
    setBusy(true);
    setError('');
    try {
      const original = new Image();
      original.src = '/conota-logo.png';
      await original.decode();
      setLogo(original);
      setPosition(null);
    } catch {
      setError('Could not open the Conota logo. Try again or choose your own.');
    } finally {
      setBusy(false);
    }
  }

  function placeLogo(event: React.MouseEvent<HTMLCanvasElement>) {
    if (!position || !logo) return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const { width, height } = target;
    const box = logoBounds(width, height, logo.naturalWidth, logo.naturalHeight, position);
    const percent = (center: number, total: number, size: number) =>
      Math.max(0, Math.min(100, Math.round(100 * (center - size / 2) / Math.max(1, total - size))));
    setPosition({
      ...position,
      x: percent((event.clientX - rect.left) * width / rect.width, width, box.width),
      y: percent((event.clientY - rect.top) * height / rect.height, height, box.height)
    });
  }

  async function load(file: File, isLogo = false) {
    const limit = isLogo ? 2 : 15;
    if (!formats.includes(file.type) || file.size > limit * 1024 * 1024) {
      setError('Choose a JPG, PNG or WebP up to ' + limit + ' MiB.');
      return;
    }
    setBusy(true);
    setError('');
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (isLogo) {
        setLogo(image);
        setPosition(current => current ?? { x: 95, y: 5, size: 18 });
      } else {
        setPhoto(image);
        await restoreLogo();
      }
    } catch {
      setError('Could not open that image. Try another JPG, PNG or WebP.');
    } finally {
      URL.revokeObjectURL(url);
      setBusy(false);
    }
  }

  function save() {
    if (!canvas.current || !ready || !valid || !filled) return;
    setBusy(true);
    setError('');
    canvas.current.toBlob(blob => {
      if (blob) downloadBlob(blob, 'photo-stamp.jpg');
      else setError('Could not save the JPG. Try a smaller photo.');
      setBusy(false);
    }, 'image/jpeg', 0.93);
  }

  function picker(isLogo: boolean) {
    return <label className={button}>
      {!isLogo && <Camera size={18} />}
      {isLogo ? position ? 'Replace logo' : 'Use my logo' : 'Take a photo'}
      <input className="sr-only" type="file" disabled={busy} accept={formats.join(',')}
        capture={isLogo ? undefined : 'environment'} onChange={event => {
          const file = event.target.files?.[0];
          if (file) void load(file, isLogo);
          event.target.value = '';
        }} />
    </label>;
  }

  const alert = error && <p role="alert" className="text-sm text-stamp">{error}</p>;
  if (!photo) return (
    <div className="space-y-4 rounded-2xl border border-line bg-paper-2 p-4 text-center sm:p-6">
      <FileDropzone title={busy ? 'Opening photo…' : 'Add a photo'} disabled={busy} multiple={false}
        hint="Drop or choose a JPG, PNG or WebP up to 15 MiB." accept={formats}
        maxSizeBytes={15 * 1024 * 1024} onFiles={files => void load(files[0])} />
      {picker(false)}
      {alert}
      <p className="text-sm text-ink-soft">Enter coordinates manually. No location permission needed.</p>
    </div>
  );

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.2fr_1fr]">
      <section className="min-w-0 space-y-3 rounded-2xl border border-line bg-paper-2 p-3 lg:sticky lg:top-24">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-bold">Live preview</h2>
          <button type="button" disabled={busy} className={button} onClick={() => {
            setPhoto(null); setLogo(null); setPosition(null); setStamp(initial); setError(''); setReady(false);
          }}><RotateCcw size={16} /> Reset</button>
        </div>
        <div className="rounded-xl bg-paper-3 p-2">
          <canvas ref={canvas} onClick={placeLogo} style={{ cursor: position ? 'crosshair' : 'default' }} aria-label="Stamped photo preview" className="mx-auto block max-h-[24svh] sm:max-h-[52vh] max-w-full" />
        </div>
        {position && <p className="text-center text-sm text-doc">Tap the photo to move your logo.</p>}
        <p className="text-center font-mono text-xs text-ink-soft">JPG · {stampDimensions(photo.naturalWidth, photo.naturalHeight).join(' × ')} px</p>
        {alert}
        <PrimaryAction type="button" dock={valid && filled} onClick={save} disabled={busy || !ready || !valid || !filled}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-doc font-bold text-white hover:bg-doc-bright disabled:opacity-50">
          <Download size={18} /> Download JPG
        </PrimaryAction>
        {!filled && <p className="text-center text-sm text-ink-soft">Add at least one detail or a logo to save.</p>}
      </section>
      <section className="min-w-0 space-y-4 rounded-2xl border border-line bg-paper-2 p-4 text-sm font-semibold sm:p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold"><MapPin className="text-doc" size={20} /> Stamp details</h2>
        <label className="block">Place or address
          <input className={field} maxLength={80} placeholder="e.g. Liberty Market, Lahore" value={stamp.address} onChange={e => update({address:e.target.value})} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(['latitude','longitude'] as const).map(key => <label key={key} className="min-w-0 capitalize">{key}
            <input className={field} maxLength={18} autoComplete="off" placeholder={key === 'latitude' ? '31.51' : '74.34'}
              value={stamp[key]} onChange={e => update({[key]:e.target.value})} />
          </label>)}
        </div>
        {!valid && <p role="alert" className="text-stamp">Enter both coordinates in decimal degrees. Latitude ranges from −90 to 90 and longitude from −180 to 180.</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          {(['date','time'] as const).map(key => <label key={key} className="min-w-0 capitalize">{key}
            <input className={field} type={key} value={stamp[key]} onChange={e => update({[key]:e.target.value})} />
          </label>)}
        </div>
        <details className="tool-options">
          <summary>Layout, color and opacity</summary>
          <fieldset className="border-t border-line pt-3">
            <legend className="pr-3 font-bold">Stamp layout</legend>
            <div className="grid grid-cols-3 gap-2">
              {(['Banner','Label','Top'] as const).map(layout =>
                <button type="button" key={layout} aria-pressed={stamp.layout === layout}
                  className="min-h-11 rounded-lg border border-rule aria-pressed:border-doc aria-pressed:bg-doc-soft aria-pressed:text-doc"
                  onClick={() => update({layout})}>{layout}</button>)}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <label>Text color
              <select className={field} value={stamp.color} onChange={e => update({color:e.target.value})}>
                {['white','gold','aqua','black'].map(color => <option key={color} value={color}>{color}</option>)}
              </select>
            </label>
            <label>Text size
              <select className={field} value={stamp.size} onChange={e => update({size:Number(e.target.value)})}>
                <option value={2}>Small</option><option value={3}>Medium</option><option value={4}>Large</option>
              </select>
            </label>
          </div>
          <label className="block">Background opacity · {stamp.opacity}%
            <input className="block h-11 w-full accent-doc" type="range" value={stamp.opacity} onChange={e => update({opacity:Number(e.target.value)})} />
          </label>
        </details>
        <fieldset className="space-y-3 border-t border-line pt-3">
          <legend className="pr-3 font-bold">Photo logo</legend>
          <p className="font-normal text-ink-soft">
            {position ? 'Tap the preview or use the sliders to position your logo.' :
              logo ? 'Conota · top right. Replace or remove it if this photo was not captured with Conota.' :
              'No logo selected.'}
          </p>
          <div className="flex flex-wrap gap-2">
            {picker(true)}
            {(!logo || position) && <button type="button" className={button} disabled={busy} onClick={restoreLogo}>Restore Conota</button>}
            {logo && <button type="button" className={button} disabled={busy} onClick={() => {
              setLogo(null); setPosition(null); setError('');
            }}>Remove logo</button>}
          </div>
          <p className="text-xs font-normal text-ink-soft">JPG, PNG or WebP · up to 2 MiB</p>
          {position && (['x', 'y', 'size'] as const).map(key => (
            <label key={key} className="block">
              {{ x: 'Horizontal position', y: 'Vertical position', size: 'Logo size' }[key]} · {position[key]}%
              <input className="block h-11 w-full accent-doc" type="range" value={position[key]}
                min={key === 'size' ? 5 : 0} max={key === 'size' ? 50 : 100}
                onChange={e => setPosition({ ...position, [key]: Number(e.target.value) })} />
            </label>
          ))}
        </fieldset>
        <p className="font-normal text-ink-soft">A stamp cannot verify when or where a photo was taken.</p>
      </section>
    </div>
  );
}

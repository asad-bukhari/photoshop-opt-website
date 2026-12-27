'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, ImageIcon, RotateCcw, Save, X } from 'lucide-react';
import { FileDropzone } from '@/components/tool/FileDropzone';
import { PrimaryAction } from '@/components/tool/ToolWorkspace';
import type { BulkImageResult, BulkImageSettings } from '@/lib/types';
import { useObjectUrl } from '@/lib/hooks/useObjectUrl';
import { defaultBatch, readPreset, savePreset, settingsError, zipEligible } from '@/lib/utils/bulkImage';
import { imageZip, inputTypes, openBatchImage, processBatchImage, runImageBatch } from '@/lib/utils/bulkImageCanvas';
import { downloadBlob } from '@/lib/utils/download';
import { formatBytes } from '@/lib/utils/format';

const card = 'min-w-0 space-y-4 rounded-2xl border border-line bg-paper-2 p-4 shadow-sm sm:p-5';
const label = 'block min-w-0 space-y-1 text-sm font-semibold';
const control = 'block w-full min-w-0 min-h-11 rounded-lg border border-rule bg-paper-2 px-2 text-base font-medium text-ink';
const button = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-rule px-3 text-sm font-bold text-doc hover:bg-doc-soft focus-within:ring-2 disabled:opacity-50';
const primary = 'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-doc px-4 py-3 font-bold text-white hover:bg-doc-bright disabled:opacity-50';
const note = 'text-sm leading-relaxed text-ink-soft';

function Step({ number, title }: { number: string; title: string }) {
  return <h2 className="flex items-center gap-3 font-display text-lg font-bold">
    <span className="rounded-md bg-doc-soft px-2 py-1 font-mono text-xs text-doc">{number}</span>{title}
  </h2>;
}

function Preview({ file, result }: { file: File; result?: BulkImageResult }) {
  const [original, showOriginal] = useState(false);
  const output = result && 'blob' in result ? result : undefined;
  const input = !output || original;
  const url = useObjectUrl(input ? inputTypes.includes(file.type) && file.size <= 20_000_000 ? file : null : output.blob);
  const [failed, setFailed] = useState('');
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-doc">{input ? 'Original' : 'Processed'} preview</p>
        {output && <button className={button} onClick={() => showOriginal(!original)}>{original ? 'Show processed' : 'Show original'}</button>}
      </div>
      <div className="grid min-h-40 place-items-center overflow-hidden rounded-xl border border-line bg-paper-3 p-2">
        {url && failed !== url ? <img className="max-h-72 max-w-full object-contain" src={url} alt="Selected image" onError={() => setFailed(url)} />
          : <p className={note}>Preview unavailable</p>}
      </div>
      <p className="truncate text-xs text-ink-soft">{input ? file.name : output.name}</p>
    </div>
  );
}

export function BulkImageProcessorTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [settings, setSettings] = useState(defaultBatch);
  const [text, setText] = useState('');
  const [logo, setLogo] = useState<File>();
  const [results, setResults] = useState<BulkImageResult[]>([]);
  const [selected, setSelected] = useState(0);
  const [busy, setBusy] = useState(false);
  const [packing, setPacking] = useState(false);
  const [importing, setImporting] = useState(false);
  const [canceled, setCanceled] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const controller = useRef<AbortController | null>(null);
  const summary = useRef<HTMLDivElement>(null);
  useEffect(() => () => controller.current?.abort(), []);
  const locked = busy || packing || importing;
  const eligible = results.filter(zipEligible).length;
  const invalid = settingsError(settings);
  const missing = settings.watermark === 'text' && !text.trim() ? 'Enter watermark text.' :
    settings.watermark === 'logo' && !logo ? 'Choose a logo.' : '';

  function invalidate() {
    setError('');
    setNotice('');
    setResults([]);
    setCanceled(false);
  }

  function change(update: Partial<BulkImageSettings>) {
    invalidate();
    setSettings({ ...settings, ...update });
  }

  function clearFiles() {
    invalidate();
    setSelected(0);
    setFiles([]);
  }

  function add(next: File[]) {
    if (files.length + next.length > 50) {
      setError('Choose at most 50 images per batch. No files were added.');
      return;
    }
    invalidate();
    setFiles([...files, ...next]);
  }

  async function importPreset(file: File) {
    setImporting(true);
    try {
      if (file.size > 4096) throw new Error();
      const preset = readPreset(await file.text());
      change(preset);
      setLogo(undefined);
      setText('');
      setNotice('Preset loaded. Watermark content is always supplied separately.');
    } catch {
      setError('Choose a valid version 1 image preset. Current settings were kept.');
    } finally {
      setImporting(false);
    }
  }

  async function run() {
    if (locked || invalid || missing || !files.length) return;
    invalidate();
    const abort = new AbortController();
    controller.current = abort;
    setBusy(true);
    let mark: HTMLImageElement | undefined;
    try {
      const access = await fetch('/api/pro/access', { cache: 'no-store', redirect: 'error', signal: abort.signal });
      if (access.status !== 200) throw new Error('Pro access could not be confirmed. Check your account and retry.');
      if (settings.watermark === 'logo' && logo) mark = await openBatchImage(logo, true);
      await runImageBatch(files, settings, abort.signal,
        file => processBatchImage(file, settings, text.trim(), abort.signal, mark),
        result => setResults(previous => [...previous, result]));
    } catch (issue) {
      if (abort.signal.aborted) setCanceled(true);
      else setError(issue instanceof Error ? issue.message : 'Unable to start processing.');
    } finally {
      mark?.removeAttribute('src');
      controller.current = null;
      setBusy(false);
      requestAnimationFrame(() => summary.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' }));
    }
  }

  async function downloadZip() {
    setPacking(true);
    try {
      const zip = await imageZip(results);
      downloadBlob(zip, canceled ? 'images-partial.zip' : 'images.zip');
    } catch {
      setError('ZIP export failed. Download individual results or try a smaller batch.');
    } finally { setPacking(false); }
  }

  function numeric(key: 'width' | 'height' | 'quality' | 'target' | 'scale' | 'opacity', title: string, max: number, min = 1) {
    return <label className={label}>{title}
      <input className={control} type="number" inputMode="numeric" min={min} max={max} value={settings[key] || ''}
        onChange={event => change({ [key]: Number(event.target.value) })} />
    </label>;
  }

  function choice<K extends 'resize' | 'format' | 'compression' | 'watermark' | 'position'>(
    key: K, title: string, options: Record<BulkImageSettings[K], string>
  ) {
    return <label className={label}>{title}
      <select className={control} value={settings[key]} onChange={event => change({ [key]: event.target.value })}>
        {Object.entries<string>(options).map(([value, title]) => <option key={value} value={value}>{title}</option>)}
      </select>
    </label>;
  }

  return (
    <div className="space-y-5">
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Step number="01" title="Source images" />
          <button className={button} disabled={locked} onClick={() => {
            clearFiles(); setSettings(defaultBatch); setLogo(undefined); setText('');
          }}><RotateCcw size={16} /> Reset</button>
        </div>
        <FileDropzone disabled={locked} compact={files.length > 0} onFiles={add}
          title="Choose images" hint="Drop JPG, PNG, WebP or supported AVIF · Up to 50 files · 20 MB each" />
        <p className={note}>Images stay in this tab. For basic multi-image compression, use the <a className="font-semibold text-doc underline" href="/image-compressor">free compressor</a>.</p>
      </section>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <fieldset className={card} disabled={locked}>
          <Step number="02" title="Batch settings" />
          <div className="flex flex-wrap gap-2">
            <button className={button} disabled={Boolean(invalid)}
              onClick={() => downloadBlob(new Blob([savePreset(settings)], { type: 'application/json' }), 'image-preset.json')}>
              <Save size={16} /> Save preset
            </button>
            <label className={button}>Load preset
              <input className="sr-only" type="file" accept=".json,application/json" onChange={event => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) void importPreset(file);
              }} />
            </label>
          </div>
          <p className={note}>Preset files include settings and the name pattern. Images, logos and watermark text stay out.</p>
          {notice && <p role="status" className={note}>{notice}</p>}
          {choice('resize', 'Resize', { original: 'Original pixels', fit: 'Fit within bounds', crop: 'Center crop to fill' })}
          {settings.resize !== 'original' && <div className="grid grid-cols-2 gap-3">
            {numeric('width', 'Width (px)', 6000)}
            {numeric('height', 'Height (px)', 6000)}
          </div>}
          <p className={note}>{settings.resize === 'fit' ? 'Keeps proportions without enlarging smaller images.' : settings.resize === 'crop' ? 'Fills the exact dimensions. Edges may be cropped.' : 'Preserves the original dimensions.'}</p>
          {choice('format', 'Output format', { jpeg: 'JPG', png: 'PNG', webp: 'WebP' })}
          {settings.format === 'png' ? <p className={note}>PNG preserves transparency and has no KB or quality control.</p> : <>
            <p className={note}>{settings.format === 'jpeg' ? 'JPG replaces transparency with white.' : 'WebP preserves transparency.'}</p>
            {choice('compression', 'Compression', { quality: 'Fixed quality', target: 'Under a size limit' })}
            {settings.compression === 'target' ? numeric('target', 'Under (KB)', 10240) : numeric('quality', 'Quality (%)', 100, 30)}
            {settings.compression === 'target' && <p className={note}>1 KB = 1,000 bytes. If quality changes are insufficient, the file is flagged without shrinking its dimensions.</p>}
          </>}
          {choice('watermark', 'Watermark', { none: 'No watermark', text: 'Text', logo: 'Logo' })}
          {settings.watermark === 'text' && <label className={label}>Watermark text
            <input className={control} maxLength={100} value={text} autoComplete="off" onChange={event => { invalidate(); setText(event.target.value); }} />
          </label>}
          {settings.watermark === 'logo' && <label className={label}>Choose logo · Up to 5 MB
            <input type="file" accept={inputTypes.join(',')} className="block min-h-11 w-full min-w-0 py-2" onChange={event => {
              invalidate(); setLogo(event.target.files?.[0]); event.target.value = '';
            }} />
            {logo && <span className="block truncate text-doc">{logo.name}</span>}
          </label>}
          {settings.watermark !== 'none' && <>
            {choice('position', 'Position', { 'top-left': 'Top left', 'top-right': 'Top right', center: 'Center', 'bottom-left': 'Bottom left', 'bottom-right': 'Bottom right' })}
            <div className="grid grid-cols-2 gap-3">
              {numeric('scale', 'Width (%)', 80)}
              {numeric('opacity', 'Opacity (%)', 100)}
            </div>
          </>}
          <label className={label}>Filename pattern
            <input className={control} value={settings.pattern} maxLength={100} autoComplete="off" onChange={event => change({ pattern: event.target.value })} />
          </label>
          <p className={note}>Use <code>{'{name} {index} {width} {height}'}</code>. The extension and duplicate suffixes are automatic.</p>
          {(invalid || missing) && <p role="status" className="text-sm text-stamp">{invalid || missing}</p>}
        </fieldset>

        <section className={card}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Step number="03" title={'Images · ' + files.length} />
            {files.length > 0 && <button className={button} disabled={locked} onClick={clearFiles}>Clear images</button>}
          </div>
          {files.length > 0 ? <Preview key={selected + '-' + Boolean(results[selected])} file={files[selected]} result={results[selected]} /> :
            <div className="grid min-h-52 place-content-center gap-3 rounded-xl border border-dashed border-rule bg-paper p-6 text-center">
              <ImageIcon className="mx-auto text-doc" size={32} />
              <p className={note}>Select a photo to preview it here. After processing, compare the original and the result.</p>
            </div>}
          <div className="max-h-96 divide-y divide-line overflow-y-auto">
            {files.map((file, index) => {
              const result = results[index];
              return <div key={index} className="space-y-1 py-2">
                <div className="flex items-center gap-1">
                  <button className={'min-h-11 min-w-0 flex-1 truncate text-left text-sm font-semibold ' + (index === selected ? 'text-doc' : 'text-ink')}
                    aria-pressed={selected === index} onClick={() => setSelected(index)}>{index + 1}. {file.name}</button>
                  <button disabled={locked} className={button} aria-label={'Remove image ' + (index + 1)} onClick={() => {
                    invalidate(); setFiles(files.filter((_, i) => i !== index)); setSelected(0);
                  }}><X size={16} /></button>
                </div>
                <p className="text-xs text-ink-soft">{file.size.toLocaleString('en-US')} bytes
                  {result && 'blob' in result && ' · ' + result.sourceWidth + ' × ' + result.sourceHeight + ' px'}</p>
                {result && ('error' in result ? <p className="text-sm text-stamp">{result.error}</p> : <>
                  <p className="break-all font-mono text-xs text-ink">{result.name} · {result.width} × {result.height} px · {result.blob.size.toLocaleString('en-US')} bytes</p>
                  {result.over && <p className="text-sm font-semibold text-gold">Over target · Excluded from ZIP</p>}
                  <button className={button} onClick={() => downloadBlob(result.blob, result.name)}><Download size={15} />
                    {result.over ? 'Save oversized file' : 'Download'} · {formatBytes(result.blob.size)}
                  </button>
                </>)}
              </div>;
            })}
          </div>
          <div ref={summary} className="space-y-3" aria-live="polite">
            {busy && <progress className="w-full" value={results.length} max={files.length} />}
            {canceled && <p className="text-sm text-gold">Canceled. Completed files are still available.</p>}
            {results.length > 0 && <p className={note}>{results.length} of {files.length} processed · {eligible} ready for ZIP · {results.length - eligible} excluded</p>}
            {error && <p role="alert" className="break-words text-sm text-stamp">{error}</p>}
            {!busy && eligible > 0 && <button className={button + ' w-full'} disabled={locked} onClick={downloadZip}>
              <Download size={16} /> {packing ? 'Preparing ZIP…' : canceled ? 'Download partial ZIP' : 'Download ZIP'} ({eligible})
            </button>}
          </div>
          {busy ? <PrimaryAction className={primary} aria-label="Cancel" onClick={() => controller.current?.abort()}>
            Cancel · {results.length} / {files.length}
          </PrimaryAction> : <PrimaryAction className={primary} dock={Boolean(files.length && !results.length)}
            disabled={!files.length || Boolean(invalid || missing) || locked} onClick={run}>
            {results.length ? 'Process again' : 'Process images'}
          </PrimaryAction>}
        </section>
      </div>
    </div>
  );
}

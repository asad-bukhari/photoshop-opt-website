'use client';

import { PrimaryAction } from '@/components/tool/ToolWorkspace';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Download,
  Maximize2,
  ShieldCheck,
  Sliders,
  Sparkles,
  Upload,
  RotateCcw
} from 'lucide-react';
import { ImageFormat, ImageOptimizationOptions, ProcessedImageItem, SocialPreset } from '@/lib/types';
import { strictByteLimit } from '@/lib/utils/canvasEncode';
import { SOCIAL_PRESETS } from '@/lib/data/initialData';
import { processImageFile } from '@/lib/utils/imageOptimizer';
import { revokeObjectUrls } from '@/lib/utils/objectUrls';

const FORMAT_LABELS: Record<ImageFormat, string> = {
  jpeg: 'JPG',
  webp: 'WebP',
  png: 'PNG',
  avif: 'AVIF'
};

const FORMAT_OPTIONS: ImageFormat[] = ['jpeg', 'webp', 'png'];

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

const DEFAULT_OPTIONS: ImageOptimizationOptions = {
  format: 'jpeg',
  targetSizeKB: 25,
  preset: 'original'
};

interface ImageOptToolProps {
  initialTargetKB?: number;
  embedded?: boolean;
}

export function ImageOptTool({ initialTargetKB, embedded = false }: ImageOptToolProps = {}) {
  const initialOptions: ImageOptimizationOptions = {
    ...DEFAULT_OPTIONS,
    targetSizeKB: initialTargetKB ?? DEFAULT_OPTIONS.targetSizeKB
  };
  const [files, setFiles] = useState<File[]>([]);
  const [processedItems, setProcessedItems] = useState<ProcessedImageItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<ProcessedImageItem | null>(null);
  const [comparisonSliderPos, setComparisonSliderPos] = useState<number>(50);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [options, changeOptions] = useState<ImageOptimizationOptions>(initialOptions);
  const [reduceFurther, setReduceFurther] = useState(false);
  const [failure, setFailure] = useState('');
  const [target, setTarget] = useState(String(initialOptions.targetSizeKB));
  const valid = Number.isInteger(Number(target)) && Number(target) >= 1 && Number(target) <= 10240;

  function invalidate() {
    setProcessedItems([]);
    setSelectedItem(null);
    setFailure('');
    setReduceFurther(false);
  }

  function setOptions(next: ImageOptimizationOptions) {
    invalidate();
    changeOptions(next);
  }

  useEffect(() => {
    if (!files.length || !valid) {
      setIsProcessing(false);
      return;
    }
    let cancelled = false;
    const urls = new Set<string>();
    async function process() {
      const results: ProcessedImageItem[] = [];
      for (const file of files) {
        try {
          const result = await processImageFile(file, options, undefined, reduceFurther);
          if (cancelled) {
            URL.revokeObjectURL(result.originalDataUrl);
            return;
          }
          urls.add(result.originalDataUrl);
          results.push(result);
        } catch {
          if (cancelled) return;
        }
      }
      if (results.length !== files.length) setFailure('Some images could not be opened. Try a smaller JPG, PNG or WebP.');
      setProcessedItems(results);
      setSelectedItem(results[0] ?? null);
      setIsProcessing(false);
    }
    setIsProcessing(true);
    const timer = window.setTimeout(process, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      revokeObjectUrls(urls);
    };
  }, [files, options, reduceFurther, valid]);

  const addFiles = (incoming: File[]) => {
    const validFiles = incoming.filter((file) => ACCEPTED_TYPES.includes(file.type));

    if (validFiles.length === 0) {
      setErrorMessage('Choose a JPG, PNG, WebP or AVIF image.');
      return;
    }

    if (validFiles.length < incoming.length) {
      setErrorMessage('Some files were skipped. Use JPG, PNG, WebP or AVIF images.');
    } else {
      setErrorMessage(null);
    }

    invalidate();
    setFiles((previous) => [...previous, ...validFiles]);
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      addFiles(Array.from(event.dataTransfer.files));
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      addFiles(Array.from(event.target.files));
    }
    event.target.value = '';
  };

  const handleReset = () => {
    setOptions(initialOptions);
    setTarget(String(initialOptions.targetSizeKB));
    setFiles([]);
    setComparisonSliderPos(50);
    setErrorMessage(null);
  };

  const handleLoadDemoSample = async () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const context = canvas.getContext('2d')!;

      const gradient = context.createLinearGradient(0, 0, 1920, 1080);
      gradient.addColorStop(0, '#0B6B4F');
      gradient.addColorStop(0.5, '#0F172A');
      gradient.addColorStop(1, '#8A6400');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 1920, 1080);

      context.fillStyle = '#FFFFFF';
      context.font = 'bold 72px sans-serif';
      context.textAlign = 'center';
      context.fillText('Sample image 1920 x 1080', 960, 510);
      context.font = '36px sans-serif';
      context.fillText('Use this image to try the compressor', 960, 580);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            const file = new File([blob], 'demo-sample.jpg', { type: 'image/jpeg' });
            setErrorMessage(null);
            addFiles([file]);
          }
        },
        'image/jpeg',
        0.95
      );
    } catch (error) {
      console.error(error);
      setErrorMessage('The demo image could not be created.');
    }
  };

  const handleDownloadSingle = (item: ProcessedImageItem) => {
    const anchor = document.createElement('a');
    anchor.href = item.optimizedDataUrl;
    anchor.download = item.name;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const limit = strictByteLimit(options.targetSizeKB);
  const sizeLabel = (bytes: number) => (bytes / 1000).toFixed(3) + ' KB';

  return (
    <div className="space-y-4">
      {!embedded && (
        <header className="space-y-2.5 border-l-4 border-doc pl-3 sm:space-y-3 sm:pl-5">
          <p className="font-mono text-xs uppercase tracking-widest text-doc">Image compressor</p>
          <h1 className="max-w-3xl font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            Compress an image to 20KB, 50KB or 100KB
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed sm:text-base text-ink-soft">
            Choose a size and add your photos. Compression starts automatically on your device.
          </p>
        </header>
      )}

      <div className="mx-auto max-w-3xl space-y-3">
        {!files.length ? (
          <div className="space-y-2">
            <label
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleDrop}
              className="block cursor-pointer rounded-2xl border-2 border-dashed border-doc/30 bg-doc-soft/60 p-4 text-center transition-colors hover:border-doc/60 hover:bg-doc-soft focus-within:ring-2 focus-within:ring-gold focus-within:ring-offset-2 focus-within:ring-offset-paper sm:p-8"
            >
              <input
                type="file"
                onChange={handleFileSelect}
                multiple
                accept={ACCEPTED_TYPES.join(',')}
                className="sr-only"
              />
              <span className="mx-auto flex h-11 w-11 items-center sm:h-14 sm:w-14 justify-center rounded-xl bg-doc text-white">
                <Upload className="h-7 w-7" />
              </span>
              <h2 className="mt-2 font-display text-lg font-bold text-ink">Choose photos</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Drag and drop files here, or tap to choose. JPG, PNG, WebP and AVIF input.
              </p>
              <p className="mt-2 hidden text-xs text-ink-soft sm:block">No enforced file-size limit. Very large images may be slow on a phone.</p>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleLoadDemoSample}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-semibold text-doc transition-colors hover:bg-paper-3"
              >
                <Sparkles className="h-4 w-4" />
                Load demo image
              </button>
              <p className="hidden text-xs text-ink-soft sm:block">JPG, PNG or WebP output. AVIF input is decoded when your browser supports it.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-paper-2 px-3 text-sm">
            <span className="min-w-0 flex-1 truncate font-semibold">{files.length === 1 ? files[0].name : files.length + ' photos'}</span>
            <label className="flex min-h-11 cursor-pointer items-center font-semibold text-doc focus-within:ring-2">
              Add more
              <input type="file" multiple className="sr-only" accept={ACCEPTED_TYPES.join(',')} onChange={handleFileSelect} />
            </label>
            <button type="button" onClick={handleReset} className="flex min-h-11 items-center gap-1 text-ink-soft">
              <RotateCcw size={15} /> Start again
            </button>
          </div>
        )}
        {(errorMessage || failure) && <p role="alert" className="text-sm text-stamp">{errorMessage || failure}</p>}
        <div role="status" className="space-y-3">
          {isProcessing && <p className="rounded-xl bg-doc-soft p-4 font-semibold text-doc">Preparing your photos…</p>}
          {processedItems.map(item => {
            const over = item.optimizedSize > limit;
            return (
              <section key={item.id} className="space-y-3 rounded-2xl border border-line bg-paper-2 p-4">
                <div className="flex items-center gap-3">
                  <img alt="" src={item.optimizedDataUrl} className="h-14 w-14 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <h2 className="truncate font-bold">{over ? 'Above the size limit' : 'Photo ready'}</h2>
                    <p className="truncate text-xs text-ink-soft">{item.name}</p>
                    <p className="text-sm">{sizeLabel(item.originalSize)} → <strong>{sizeLabel(item.optimizedSize)}</strong></p>
                  </div>
                </div>
                {over && (
                  <div className="space-y-2 text-sm">
                    <p>This file must be under {target} KB. {item.format === 'png' ? 'PNG keeps transparency. JPG does not.' : 'Choose a larger limit or a smaller image.'}</p>
                    {!reduceFurther && <button type="button" className="min-h-12 w-full rounded-xl bg-doc font-bold text-white"
                      onClick={() => {
                        if (item.format === 'png') setOptions({ ...options, format: 'jpeg' });
                        else { invalidate(); setReduceFurther(true); }
                      }}>{item.format === 'png' ? 'Try JPG instead' : 'Try smaller dimensions'}</button>}
                  </div>
                )}
                <PrimaryAction type="button" dock={processedItems.length === 1 && !over} onClick={() => handleDownloadSingle(item)}
                  className={'flex min-h-12 w-full items-center justify-center gap-2 rounded-xl font-bold ' +
                    (over ? 'border border-rule text-ink-soft' : 'bg-doc text-white hover:bg-doc-bright')}>
                  <Download size={18} /> {over ? 'Save oversized file' : 'Download photo'}
                </PrimaryAction>
                {processedItems.length > 1 && <button type="button" className="min-h-11 text-sm font-semibold text-doc" aria-pressed={selectedItem === item}
                  onClick={() => setSelectedItem(item)}>{selectedItem === item ? 'Selected for comparison' : 'Select for comparison'}</button>}
              </section>
            );
          })}
        </div>
        <details className="rounded-xl border border-line bg-paper-2 px-4" open={!embedded && !files.length}>
          <summary className="min-h-12 cursor-pointer py-3 font-semibold text-doc">
            Size limit · {valid ? target + ' KB' : 'Enter a size'} · {FORMAT_LABELS[options.format]}
          </summary>
          <div className="space-y-3 pb-4">
            <div className="space-y-2">
              <label htmlFor="target-size" className="flex items-center justify-between text-sm font-medium text-ink">
                <span>Target file size</span>
                <span className="font-mono text-sm font-bold text-doc">{valid ? target + ' KB' : '—'}</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="target-size"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="10240"
                  value={target}
                  onChange={event => {
                    setTarget(event.target.value);
                    setOptions({ ...options, targetSizeKB: Number(event.target.value) });
                  }}
                  className="min-h-11 w-full rounded-lg border border-line bg-paper-3 px-3 text-base font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                />
                <span className="flex-shrink-0 font-mono text-sm font-bold uppercase text-ink-soft">KB</span>
              </div>
              <div aria-label="Common target sizes" className="grid grid-cols-3 gap-2">
                {[20, 50, 100].map((size) => (
                  <button key={size} type="button" onClick={() => { setTarget(String(size)); setOptions({ ...options, targetSizeKB: size }); }} aria-pressed={options.targetSizeKB === size}
                    className={`min-h-11 rounded-lg border px-1 text-sm font-semibold ${options.targetSizeKB === size ? 'border-doc bg-doc-soft text-doc' : 'border-line bg-paper-2 text-ink-soft hover:border-doc/40'}`}>
                    {size} KB
                  </button>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-ink-soft">
                The tool lowers quality and, if needed, resolution until the output fits. PNG ignores the target size.
              </p>
            </div>
            {!valid && <p role="alert" className="text-stamp">Enter a whole number from 1 to 10,240 KB.</p>}
            <details>
              <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-bold"><Sliders size={16} /> More options</summary>
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-ink">Output format</legend>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-line bg-paper-3 p-1">
                  {FORMAT_OPTIONS.map((format) => (
                    <button
                      key={format}
                      type="button"
                      onClick={() => setOptions({ ...options, format })}
                      aria-pressed={options.format === format}
                      className={`min-h-11 rounded-lg text-sm font-bold uppercase transition-colors ${
                        options.format === format
                          ? 'bg-doc text-white'
                          : 'text-ink-soft hover:bg-paper-2 hover:text-ink'
                      }`}
                    >
                      {FORMAT_LABELS[format]}
                    </button>
                  ))}
                </div>
              </fieldset>
              <details className="group rounded-xl border border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span>Advanced options</span>
                  <span className="flex items-center gap-2 text-xs font-normal text-ink-soft">
                    {options.preset === 'original' ? 'Original size' : 'Preset selected'}
                    <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </span>
                </summary>
                <div className="space-y-3 border-t border-line p-3">
                  <div className="space-y-2">
                    <label htmlFor="dimension-preset" className="text-sm font-medium text-ink">
                      Dimension preset
                    </label>
                    <select
                      id="dimension-preset"
                      value={options.preset}
                      onChange={(event) => setOptions({ ...options, preset: event.target.value as SocialPreset })}
                      className="min-h-11 w-full rounded-lg border border-line bg-paper-3 px-3 text-base text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                    >
                      {SOCIAL_PRESETS.map((preset) => (
                        <option key={preset.id} value={preset.id}>
                          {preset.name} {preset.width ? `(${preset.width} x ${preset.height})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-line bg-paper-3 p-3 text-xs leading-relaxed text-ink-soft">
                    <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-doc" />
                    <span>EXIF metadata, including GPS data, is removed automatically when the image is re-encoded.</span>
                  </div>
                </div>
              </details>
            </details>
          </div>
        </details>
        {selectedItem && (
          <details className="rounded-xl border border-line bg-paper-2 px-4">
            <summary className="min-h-12 cursor-pointer py-3 font-semibold text-doc">Compare quality</summary>
            <section aria-labelledby="comparison-title" className="rounded-2xl border border-line bg-paper-2 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Maximize2 className="h-4 w-4 flex-shrink-0 text-gold" />
                  <h2 id="comparison-title" className="font-display text-base font-bold text-ink">
                    Visual comparison
                  </h2>
                  <span className="truncate font-mono text-xs text-ink-soft">{selectedItem.name}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-soft">
                  <span>
                    Original: <strong className="text-ink">{(selectedItem.originalSize / 1000).toFixed(1)} KB</strong>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span className="font-bold text-doc">
                    {(selectedItem.optimizedSize / 1000).toFixed(1)} KB ({selectedItem.savedPercentage > 0 ? `-${selectedItem.savedPercentage}%` : '0%'})
                  </span>
                </div>
              </div>

              <div className="relative mt-3 aspect-[4/3] max-h-[60vh] w-full select-none overflow-hidden rounded-xl border border-line bg-paper-3 focus-within:ring-2 focus-within:ring-gold focus-within:ring-offset-2 focus-within:ring-offset-paper sm:aspect-[16/9]">
                <img
                  src={selectedItem.optimizedDataUrl}
                  alt={`Compressed ${FORMAT_LABELS[selectedItem.format]} version of ${selectedItem.name}`}
                  className="absolute inset-0 h-full w-full object-contain"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - comparisonSliderPos}% 0 0)` }}
                >
                  <img
                    src={selectedItem.originalDataUrl}
                    alt={`Original version of ${selectedItem.name}`}
                    className="absolute left-0 top-0 h-full w-full object-contain"
                  />
                  <div className="absolute left-3 top-3 rounded-lg bg-black/70 px-2.5 py-1 font-mono text-xs font-bold uppercase text-white backdrop-blur-md">
                    Original ({selectedItem.originalWidth} x {selectedItem.originalHeight})
                  </div>
                </div>

                <div className="absolute right-3 top-3 rounded-lg bg-doc px-2.5 py-1 font-mono text-xs font-bold uppercase text-white backdrop-blur-md">
                  Compressed ({selectedItem.optimizedWidth} x {selectedItem.optimizedHeight})
                </div>

                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold" style={{ left: comparisonSliderPos + '%' }} />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={comparisonSliderPos}
                  onChange={(event) => setComparisonSliderPos(parseFloat(event.target.value))}
                  aria-label="Drag to compare the original and compressed image"
                  className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>

              <div className="mt-2 flex flex-col gap-1 text-xs text-ink-soft sm:flex-row sm:justify-between">
                <span>Drag the slider to compare the result.</span>
                <span>Processing time: {selectedItem.processingTimeMs} ms</span>
              </div>
            </section>
          </details>
        )}
      </div>
    </div>
  );
}

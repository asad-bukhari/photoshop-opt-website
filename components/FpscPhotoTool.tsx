'use client';

import { useState } from 'react';
import { CheckCircle2, FileImage, ShieldCheck, Trash2 } from 'lucide-react';
import { useObjectUrl } from '@/lib/hooks/useObjectUrl';
import { downloadBlob } from '@/lib/utils/download';
import { buildFilename, formatBytes } from '@/lib/utils/format';
import { loadImageFile } from '@/lib/utils/loadImage';
import {
  FPSC_MAX_INPUT_BYTES,
  FPSC_MAX_INPUT_PIXELS,
  FPSC_TARGET_BYTES,
  isFpscPhotoSize,
  prepareFpscPhoto,
  type FpscFraming,
  type FpscPhotoResult
} from '@/lib/utils/fpscPhoto';
import { FileDropzone } from './tool/FileDropzone';
import { ResultActions } from './tool/ResultActions';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function FpscPhotoTool() {
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [framing, setFraming] = useState<FpscFraming>('keep');
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [result, setResult] = useState<FpscPhotoResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sourceUrl = useObjectUrl(file);
  const resultUrl = useObjectUrl(result?.blob ?? null);
  const filename = file ? buildFilename(file.name, 'fpsc', 'jpg') : 'fpsc-photo.jpg';
  const compliant = result !== null && result.blob.type === 'image/jpeg' && isFpscPhotoSize(result.blob.size);

  const reset = () => {
    setFile(null);
    setImage(null);
    setResult(null);
    setFraming('keep');
    setOffsetX(0);
    setOffsetY(0);
    setError(null);
  };

  const handleFiles = async (incoming: File[]) => {
    const nextFile = incoming[0];
    if (!nextFile) return;
    reset();
    setIsLoading(true);
    try {
      const nextImage = await loadImageFile(nextFile);
      if (nextImage.naturalWidth * nextImage.naturalHeight > FPSC_MAX_INPUT_PIXELS) {
        throw new Error('This photo is larger than 32 megapixels. Resize it or choose a smaller image first.');
      }
      setFile(nextFile);
      setImage(nextImage);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'The image could not be opened.');
    } finally {
      setIsLoading(false);
    }
  };

  const invalidateResult = () => {
    setResult(null);
    setError(null);
  };

  const prepare = async () => {
    if (!image || isPreparing) return;
    setIsPreparing(true);
    invalidateResult();
    try {
      const nextResult = await prepareFpscPhoto(image, framing, offsetX, offsetY);
      setResult(nextResult);
    } catch (conversionError) {
      setError(conversionError instanceof Error ? conversionError.message : 'The photo could not be prepared.');
    } finally {
      setIsPreparing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-2 rounded-2xl border border-doc/25 bg-doc-soft p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs font-semibold text-ink-soft">File format</p>
          <p className="font-display text-lg font-bold text-ink">JPG / JPEG</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-ink-soft">FPSC size limit</p>
          <p className="font-display text-lg font-bold text-ink">Below 30 KB</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-ink-soft">Safe target</p>
          <p className="font-display text-lg font-bold text-ink">29,000 bytes</p>
        </div>
      </div>
      {!file && (
        <FileDropzone
          onFiles={handleFiles}
          accept={ACCEPTED_TYPES}
          maxSizeBytes={FPSC_MAX_INPUT_BYTES}
          multiple={false}
          title={isLoading ? 'Opening photo...' : 'Choose your passport-style photo'}
          hint="Choose a clear JPG, PNG or WebP image, up to 15 MB and 32 megapixels."
          disabled={isLoading}
        />
      )}
      {error && (
        <p role="alert" className="rounded-xl border border-stamp/30 bg-stamp/5 px-4 py-3 text-sm text-stamp">
          {error}
        </p>
      )}

      {file && image && (
        <div className="grid min-w-0 gap-4 lg:grid-cols-12">
          <section className="space-y-4 rounded-2xl border border-line bg-paper-2 p-4 lg:col-span-7 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <FileImage className="h-4 w-4 text-doc" />
                <h2 className="font-display text-base font-bold text-ink">Photo preview</h2>
              </div>
              <button
                type="button"
                onClick={reset}
                disabled={isPreparing}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-ink-soft hover:bg-paper-3 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" /> Remove photo
              </button>
            </div>
            <div className={`grid gap-3 ${result ? 'sm:grid-cols-2' : ''}`}>
              <div className="min-w-0">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">Original</p>
                <div className="flex min-h-40 items-center justify-center rounded-xl border border-line bg-paper-3 p-2">
                  {sourceUrl && (
                    <img src={sourceUrl} alt="Original passport-style photo" className="max-h-[48vh] w-auto max-w-full object-contain" />
                  )}
                </div>
                <p className="mt-2 break-all font-mono text-xs text-ink-soft">{file.name}</p>
                <p className="text-xs text-ink-soft">{image.naturalWidth} × {image.naturalHeight} px · {formatBytes(file.size)}</p>
              </div>

              {result && (
                <div className="min-w-0">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-doc">Prepared JPG</p>
                  <div className="flex min-h-40 items-center justify-center rounded-xl border border-doc/30 bg-paper-3 p-2">
                    {resultUrl && (
                      <img src={resultUrl} alt="Prepared FPSC JPG preview" className="max-h-[48vh] w-auto max-w-full object-contain" />
                    )}
                  </div>
                  <p className="mt-2 break-all font-mono text-xs text-ink-soft">{filename}</p>
                  <p className="text-xs text-ink-soft">{result.width} × {result.height} px · {result.blob.size.toLocaleString('en-US')} bytes</p>
                </div>
              )}
            </div>
          </section>

          <aside className="min-w-0 space-y-4 rounded-2xl border border-line bg-paper-2 p-4 sm:p-5 lg:col-span-5">
            <h2 className="font-display text-base font-bold text-ink">Prepare your photo</h2>
            <fieldset className="space-y-2" disabled={isPreparing}>
              <legend className="text-sm font-medium text-ink">Framing</legend>
              <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-line bg-paper-3 p-1">
                <button
                  type="button"
                  aria-pressed={framing === 'keep'}
                  onClick={() => { setFraming('keep'); invalidateResult(); }}
                  className={`min-h-11 rounded-lg px-2 text-sm font-bold ${framing === 'keep' ? 'bg-doc text-white' : 'text-ink-soft hover:bg-paper-2'}`}
                >
                  Keep full photo
                </button>
                <button
                  type="button"
                  aria-pressed={framing === 'portrait'}
                  onClick={() => { setFraming('portrait'); invalidateResult(); }}
                  className={`min-h-11 rounded-lg px-2 text-sm font-bold ${framing === 'portrait' ? 'bg-doc text-white' : 'text-ink-soft hover:bg-paper-2'}`}
                >
                  Portrait crop
                </button>
              </div>
              <p className="text-xs leading-relaxed text-ink-soft">
                Optional 7:9 crop. FPSC does not specify this ratio or a fixed pixel size in its general guide.
              </p>
              {framing === 'portrait' && (
                <div className="space-y-1">
                  <label htmlFor="fpsc-offset-x" className="block text-xs font-semibold text-ink">Move crop horizontally</label>
                  <input id="fpsc-offset-x" type="range" min="-1" max="1" step="0.1" value={offsetX}
                    onChange={(event) => { setOffsetX(Number(event.target.value)); invalidateResult(); }}
                    className="min-h-11 w-full accent-doc" />
                  <label htmlFor="fpsc-offset-y" className="block text-xs font-semibold text-ink">Move crop vertically</label>
                  <input id="fpsc-offset-y" type="range" min="-1" max="1" step="0.1" value={offsetY}
                    onChange={(event) => { setOffsetY(Number(event.target.value)); invalidateResult(); }}
                    className="min-h-11 w-full accent-doc" />
                </div>
              )}
            </fieldset>

            <button
              type="button"
              onClick={prepare}
              disabled={isPreparing}
              className="min-h-12 w-full rounded-xl bg-doc px-4 text-base font-bold text-white hover:bg-doc-bright disabled:opacity-50"
            >
              {isPreparing ? 'Preparing JPG...' : 'Prepare FPSC JPG'}
            </button>
            {isPreparing && <p role="status" className="text-sm text-ink-soft">Checking JPEG size in your browser…</p>}

            {compliant && result && (
              <div role="status" className="rounded-xl border border-doc/30 bg-doc-soft p-3 text-sm text-ink">
                <p className="flex items-center gap-2 font-semibold text-doc">
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0" /> Ready: JPG below 30 KB
                </p>
                <p className="mt-1 font-mono text-xs">
                  {result.blob.size.toLocaleString('en-US')} bytes / {FPSC_TARGET_BYTES.toLocaleString('en-US')} byte target
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">Check that your face and details are clear before submitting.</p>
              </div>
            )}

            <ResultActions
              onDownload={() => compliant && result && downloadBlob(result.blob, filename)}
              downloadLabel="Download FPSC JPG"
              disabled={!compliant || isPreparing}
            />

            <div className="flex gap-2 rounded-xl border border-line bg-paper-3 p-3 text-xs leading-relaxed text-ink-soft">
              <ShieldCheck className="h-4 w-4 flex-shrink-0 text-doc" />
              Your photo stays on your device. JPEG encoding may reduce resolution or quality. The FPSC portal determines acceptance.
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

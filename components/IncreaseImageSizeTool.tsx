'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, FileImage, ShieldCheck, Trash2 } from 'lucide-react';
import { useObjectUrl } from '@/lib/hooks/useObjectUrl';
import { loadImageFile } from '@/lib/utils/loadImage';
import { convertImageElement } from '@/lib/utils/imageConvert';
import { downloadBlob } from '@/lib/utils/download';
import { buildFilename } from '@/lib/utils/format';
import {
  enlargeJpeg,
  hasJpegSignature,
  isSupportedGrowthInput,
  MAX_GROWTH_BYTES,
  MAX_GROWTH_PIXELS,
  targetKbToBytes
} from '@/lib/utils/increaseImageSize';
import { FileDropzone } from './tool/FileDropzone';
import { ResultActions } from './tool/ResultActions';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const TARGET_PRESETS = ['20', '30', '50', '100'];

function sizeLabel(bytes: number): string {
  return `${(bytes / 1000).toFixed(3).replace(/\.?0+$/, '')} KB · ${bytes.toLocaleString('en-US')} bytes`;
}

export function IncreaseImageSizeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [target, setTarget] = useState('20');
  const [result, setResult] = useState<Blob | null>(null);
  const [converted, setConverted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sourceUrl = useObjectUrl(file);
  const resultUrl = useObjectUrl(result);

  const reset = () => {
    setFile(null);
    setImage(null);
    setResult(null);
    setConverted(false);
    setError(null);
    setTarget('20');
  };

  const handleFiles = async (files: File[]) => {
    const nextFile = files[0];
    if (!nextFile || busy) return;
    setBusy(true);
    setError(null);
    setResult(null);
    setFile(null);
    setImage(null);
    setConverted(false);
    try {
      if (nextFile.size > MAX_GROWTH_BYTES || nextFile.size === 0) {
        throw new Error('Choose a non-empty image of at most 10 MB.');
      }
      const header = new Uint8Array(await nextFile.slice(0, 12).arrayBuffer());
      if (!isSupportedGrowthInput(header)) throw new Error('Choose a supported JPG, PNG or WebP image.');
      const decoded = await loadImageFile(nextFile);
      if (decoded.naturalWidth * decoded.naturalHeight > MAX_GROWTH_PIXELS) {
        throw new Error('This image exceeds 24 megapixels. Resize it first for reliable processing on a phone.');
      }
      setFile(nextFile);
      setImage(decoded);
      const requested = Math.min(10000, Math.max(20, Math.ceil((nextFile.size + 4) / 1000)));
      setTarget(String(requested));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The image could not be opened.');
    } finally {
      setBusy(false);
    }
  };

  const updateTarget = (value: string) => {
    if (value === target) return;
    setTarget(value);
    setBusy(false);
    setResult(null);
    setConverted(false);
    setError(null);
  };

  useEffect(() => {
    if (!file || !image || !target) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setBusy(true);
      try {
        const targetBytes = targetKbToBytes(target);
        if (targetBytes < file.size) {
          throw new Error('The original file is already larger than this target. Choose a larger size or use the image compressor.');
        }
        let bytes = new Uint8Array(await file.arrayBuffer());
        const needsConversion = !hasJpegSignature(bytes);
        if (needsConversion) {
          const encoded = await convertImageElement(image, 'jpeg', 0.95);
          bytes = new Uint8Array(await encoded.blob.arrayBuffer());
        }
        const enlarged = enlargeJpeg(bytes, targetBytes);
        const blob = new Blob([enlarged], { type: 'image/jpeg' });
        if (blob.size !== targetBytes) throw new Error('The exact output size could not be verified.');
        const verified = await loadImageFile(new File([blob], 'enlarged.jpg', { type: 'image/jpeg' }));
        if (verified.naturalWidth !== image.naturalWidth || verified.naturalHeight !== image.naturalHeight) {
          throw new Error('The output image dimensions could not be verified.');
        }
        if (!cancelled) {
          setResult(blob);
          setConverted(needsConversion);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'The file size could not be increased.');
      } finally {
        if (!cancelled) setBusy(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [file, image, target]);

  const downloadName = file && result
    ? buildFilename(file.name, `${result.size}_bytes`, 'jpg')
    : 'enlarged.jpg';

  return (
    <div className="space-y-5">
      {!file && (
        <FileDropzone
          onFiles={handleFiles}
          accept={ACCEPTED_TYPES}
          multiple={false}
          maxSizeBytes={MAX_GROWTH_BYTES}
          title={busy ? 'Opening image...' : 'Add an image'}
          hint="JPG, PNG or WebP · one image up to 10 MB. Output is JPG."
          disabled={busy}
        />
      )}
      {error && <p role="alert" className="rounded-xl border border-stamp/30 bg-stamp/5 p-3 text-sm text-stamp">{error}</p>}

      {file && image && (
        <div className="grid min-w-0 gap-5 lg:grid-cols-12">
          <section className="min-w-0 rounded-2xl border border-line bg-paper-2 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink"><FileImage className="h-4 w-4 text-doc" /> {result ? 'Output preview' : 'Image preview'}</h2>
              <button type="button" disabled={busy} onClick={reset} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink-soft hover:bg-paper-3 hover:text-stamp disabled:opacity-50">
                <Trash2 className="h-4 w-4" /> Remove
              </button>
            </div>
            <div className="mt-3 flex min-h-24 sm:min-h-[180px] items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-3 p-3">
              {(resultUrl || sourceUrl) && <img src={resultUrl || sourceUrl || undefined} alt={result ? 'Verified enlarged JPG preview' : 'Original image preview'} className="max-h-28 sm:max-h-[55vh] w-auto max-w-full object-contain" />}
            </div>
            <p className="mt-2 break-all font-mono text-xs text-ink-soft">{file.name}</p>
            <p className="mt-1 text-sm text-ink-soft">{image.naturalWidth} × {image.naturalHeight} px</p>
          </section>

          <section className="min-w-0 space-y-4 rounded-2xl border border-line bg-paper-2 p-4 sm:p-5 lg:col-span-5">
            <h2 className="font-display text-base font-bold text-ink">Set the new file size</h2>
            <p className="text-sm text-ink-soft">Original size: <strong className="text-ink">{sizeLabel(file.size)}</strong></p>
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-ink">Target presets</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TARGET_PRESETS.map((value) => (
                  <button key={value} type="button" aria-pressed={target === value} onClick={() => updateTarget(value)}
                    className={`min-h-11 rounded-lg border px-2 text-sm font-semibold transition-colors ${target === value ? 'border-doc bg-doc text-white' : 'border-line bg-paper-3 text-ink hover:bg-doc-soft'}`}>
                    {value} KB
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="space-y-1">
              <label htmlFor="increase-target-kb" className="block text-sm font-medium text-ink">Target size (KB)</label>
              <input id="increase-target-kb" type="number" inputMode="decimal" min="1" max="10000" step="0.001" value={target}
                onChange={(event) => updateTarget(event.target.value)}
                className="min-h-12 w-full rounded-lg border border-line bg-paper-2 px-3 font-mono text-base text-ink focus:border-doc focus:outline-none focus:ring-2 focus:ring-doc/20" />
              <p className="text-xs text-ink-soft">1 KB = 1,000 bytes. Up to 10,000 KB.</p>
            </div>
            {busy && <p role="status">Preparing JPG…</p>}
            {!target && <p role="alert">Enter a target size above the original file size.</p>}
            <div role="status" aria-live="polite">
              {result && <>
                <div className="rounded-xl border border-doc/30 bg-doc-soft p-3">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-doc"><CheckCircle2 className="h-4 w-4" /> Exact size verified</p>
                  <p className="mt-1 font-mono text-sm font-bold text-ink">{sizeLabel(result.size)}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{converted ? 'Converted to JPG first, then adjusted its byte size.' : 'JPG image data was not re-encoded.'} Image dimensions are unchanged.</p>
                </div>
                <div className="mt-3">
                  <ResultActions onDownload={() => downloadBlob(result, downloadName)} downloadLabel={`Download JPG · ${result.size / 1000} KB`} />
                </div>
              </>}
            </div>
            <p className="flex items-start gap-2 rounded-xl border border-line bg-paper-3 p-3 text-xs leading-relaxed text-ink-soft"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-doc" /> Processed in your browser. Your image is not uploaded.</p>
          </section>
        </div>
      )}

      <details className="tool-options">
        <summary>How this works and its limits</summary>
        <aside className="rounded-2xl border border-line bg-paper-2 p-4 text-sm leading-relaxed text-ink-soft">
          <h2 className="font-display text-base font-semibold text-ink">How this works and its limits</h2>
          <p className="mt-2">For a supported JPG, standard JPEG comment segments increase the file's byte count without changing its existing image data. Original JPG metadata, including possible location information, is retained. A PNG or WebP is converted to a still JPG first, which may change quality and replaces transparency with white.</p>
          <p className="mt-2">Adding bytes does not improve visual quality, resolution or photo compliance. Some portals strip metadata or recalculate the image size, so an exact download size does not guarantee acceptance. Choose a larger target if the file is already too big, very close to the target, or cannot be enlarged safely.</p>
        </aside>
      </details>
    </div>
  );
}

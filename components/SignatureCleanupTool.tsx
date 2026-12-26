'use client';

import { useEffect, useState } from 'react';
import { Eraser, FileImage, ShieldCheck, Trash2 } from 'lucide-react';
import { useObjectUrl } from '@/lib/hooks/useObjectUrl';
import { buildFilename, formatBytes } from '@/lib/utils/format';
import { loadImageFile } from '@/lib/utils/loadImage';
import { downloadBlob } from '@/lib/utils/download';
import {
  cleanupSignature,
  MAX_SIGNATURE_FILE_BYTES,
  signatureOutputSize,
  type SignatureFormat,
  type SignatureResult
} from '@/lib/utils/signatureCleanup';
import { FileDropzone } from './tool/FileDropzone';
import { ResultActions } from './tool/ResultActions';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function SignatureCleanupTool() {
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [strength, setStrength] = useState(35);
  const [trim, setTrim] = useState(true);
  const [format, setFormat] = useState<SignatureFormat>('png');
  const [result, setResult] = useState<SignatureResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sourceUrl = useObjectUrl(file);
  const outputUrl = useObjectUrl(result?.blob ?? null);

  const reset = () => {
    setFile(null);
    setImage(null);
    setResult(null);
    setError(null);
    setStrength(35);
    setTrim(true);
    setFormat('png');
    setProcessing(false);
  };

  const handleFiles = async (incoming: File[]) => {
    const nextFile = incoming[0];
    if (!nextFile) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      if (nextFile.size > MAX_SIGNATURE_FILE_BYTES) throw new Error('Choose an image no larger than 10 MB.');
      const decoded = await loadImageFile(nextFile);
      signatureOutputSize(decoded.naturalWidth, decoded.naturalHeight);
      setFile(nextFile);
      setImage(decoded);
      setProcessing(true);
    } catch (loadError) {
      setFile(null);
      setImage(null);
      setError(loadError instanceof Error ? loadError.message : 'The image could not be opened.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!image) return;
    let cancelled = false;
    setProcessing(true);
    setResult(null);
    setError(null);
    const timeout = window.setTimeout(async () => {
      try {
        const next = await cleanupSignature(image, strength, trim, format);
        if (!cancelled) setResult(next);
      } catch (cleanupError) {
        if (!cancelled) {
          setError(cleanupError instanceof Error ? cleanupError.message : 'The background could not be removed.');
        }
      } finally {
        if (!cancelled) setProcessing(false);
      }
    }, 160);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [image, strength, trim, format]);

  const updateSettings = () => {
    setResult(null);
    setProcessing(true);
    setError(null);
  };

  const extension = format === 'png' ? 'png' : 'jpg';
  const downloadName = buildFilename(file?.name ?? 'signature', 'cleaned', extension);

  return (
    <div className="space-y-5">
      {!file && (
        <FileDropzone
          onFiles={handleFiles}
          accept={ACCEPTED_TYPES}
          maxSizeBytes={MAX_SIGNATURE_FILE_BYTES}
          multiple={false}
          disabled={loading}
          title={loading ? 'Opening image...' : 'Add a signature image'}
          hint="Choose a JPG, PNG or WebP up to 10 MB. A dark pen on plain light paper works best."
        />
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-stamp/30 bg-stamp/5 px-4 py-3 text-sm text-stamp">{error}</p>
      )}

      {file && image && (
        <div className="grid min-w-0 gap-5 lg:grid-cols-12">
          <section className="min-w-0 rounded-2xl border border-line bg-paper-2 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <FileImage aria-hidden className="h-4 w-4 text-doc" />
                <h2 className="font-display text-base font-bold text-ink">Compare signature</h2>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink-soft hover:bg-paper-3 hover:text-stamp"
              >
                <Trash2 aria-hidden className="h-4 w-4" /> Remove
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-medium text-ink-soft">Original</h3>
                <div className="flex min-h-24 sm:min-h-40 items-center justify-center overflow-hidden rounded-xl border border-line bg-white p-2">
                  {sourceUrl && <img src={sourceUrl} alt="Original signature preview" className="max-h-[48vh] w-auto max-w-full object-contain" />}
                </div>
              </div>
              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-medium text-ink-soft">Cleaned preview</h3>
                <div
                  className="flex min-h-24 sm:min-h-40 items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-2 p-2"
                  style={{
                    backgroundImage: 'conic-gradient(var(--color-paper-3) 25%, transparent 0 50%, var(--color-paper-3) 0 75%, transparent 0)',
                    backgroundSize: '20px 20px'
                  }}
                >
                  {outputUrl ? (
                    <img src={outputUrl} alt="Cleaned signature preview" className="max-h-[48vh] w-auto max-w-full object-contain" />
                  ) : (
                    <p role="status" className="px-2 text-center text-sm text-ink-soft">{processing ? 'Cleaning...' : 'No preview yet'}</p>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-3 break-all font-mono text-xs text-ink-soft">{file.name}</p>
            {result && (
              <p role="status" className="mt-2 text-xs text-ink-soft">
                Output: <strong className="text-ink">{result.width} × {result.height} px</strong> · {formatBytes(result.blob.size)}
                {result.downscaled && ' · Reduced dimensions to stay within the processing limit.'}
              </p>
            )}
          </section>

          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <section className="space-y-4 rounded-2xl border border-line bg-paper-2 p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Eraser aria-hidden className="h-4 w-4 text-doc" />
                <h2 className="font-display text-base font-bold text-ink">Cleanup settings</h2>
              </div>
              <details className="tool-options">
                <summary>Adjust cleanup and trim</summary>
                <div className="space-y-1">
                  <label htmlFor="signature-strength" className="flex items-center justify-between text-sm font-medium text-ink">
                    <span>Cleanup strength</span>
                    <span className="font-mono text-xs text-ink-soft">{strength}%</span>
                  </label>
                  <input
                    id="signature-strength"
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={strength}
                    onChange={(event) => {
                      updateSettings();
                      setStrength(Number(event.target.value));
                    }}
                    className="min-h-11 w-full accent-doc"
                    aria-describedby="strength-help"
                  />
                  <p id="strength-help" className="text-xs text-ink-soft">Raise strength to remove more paper shading. Lower it if fine strokes disappear.</p>
                </div>
                <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={trim}
                    onChange={(event) => {
                      updateSettings();
                      setTrim(event.target.checked);
                    }}
                    className="h-5 w-5 shrink-0 accent-doc"
                  />
                  Trim blank space
                </label>
              </details>
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium text-ink">Output format</legend>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-line bg-paper-3 p-1">
                  {(['png', 'jpeg'] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={format === value}
                      onClick={() => {
                        if (format !== value) {
                          updateSettings();
                          setFormat(value);
                        }
                      }}
                      className={`min-h-11 rounded-lg px-2 text-sm font-bold transition-colors ${format === value ? 'bg-doc text-white' : 'text-ink-soft hover:bg-paper-2 hover:text-ink'}`}
                    >
                      {value === 'png' ? 'Transparent PNG' : 'White JPG'}
                    </button>
                  ))}
                </div>
              </fieldset>
              <ResultActions
                onDownload={() => result && downloadBlob(result.blob, downloadName)}
                downloadLabel={format === 'png' ? 'Download PNG' : 'Download JPG'}
                disabled={!result || processing}
              />
              <div className="flex items-start gap-2 rounded-xl border border-line bg-paper-3 p-3 text-xs leading-relaxed text-ink-soft">
                <ShieldCheck aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-doc" />
                <span>Your image is processed in this browser. It is not uploaded.</span>
              </div>
            </section>
          </aside>
        </div>
      )}

      <div className="rounded-xl border border-line bg-paper-2 p-4 text-sm leading-relaxed text-ink-soft">
        <h2 className="font-display text-base font-bold text-ink">Use only your own or authorized signature</h2>
        <p className="mt-1">This tool removes light paper pixels from an existing signature image. It does not create a signature, authenticate it, or establish permission to sign a document. Review your output against the original before using it.</p>
        <p className="mt-2">Plain, light paper with darker ink works best. Strong shadows, colored or lined paper, and faint ink may need a clearer photo. Inputs are capped at 10 MB and 32 megapixels. Larger accepted images are reduced to at most 3072 pixels per side and 6 megapixels. JPG fills transparent areas with white.</p>
      </div>
    </div>
  );
}

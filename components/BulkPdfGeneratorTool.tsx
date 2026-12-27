'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, FileText, Plus, RotateCcw, Table2, X } from 'lucide-react';
import { FileDropzone } from '@/components/tool/FileDropzone';
import { PrimaryAction } from '@/components/tool/ToolWorkspace';
import type { BulkJob, BulkResult, BulkTable, BulkTemplate, TextPlacement } from '@/lib/types';
import { matchFields, parseBulkCsv, validateJob } from '@/lib/utils/bulkCsv';
import { generateBatch, readTemplate, renderRecord } from '@/lib/utils/bulkPdf';
import { loadPdfForImages } from '@/lib/utils/pdfToJpg';
import { downloadBlob } from '@/lib/utils/download';
import { formatBytes } from '@/lib/utils/format';

const panel = 'min-w-0 space-y-4 rounded-2xl border border-line bg-paper-2 p-4 shadow-sm sm:p-5';
const control = 'min-h-11 w-full min-w-0 rounded-lg border border-rule bg-paper-2 px-2 text-base font-medium text-ink';
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-rule px-3 text-sm font-bold text-doc hover:bg-doc-soft disabled:opacity-50';
const primary = 'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-doc px-4 py-3 font-bold text-white hover:bg-doc-bright disabled:opacity-50';
const picker = 'min-h-11 min-w-0 rounded-lg border border-rule bg-paper-2 px-2 text-sm font-semibold text-ink';

function count(n: number, label: string) {
  return n + ' ' + label + (n === 1 ? '' : 's');
}

function Step({ label, title }: { label: string; title: string }) {
  return <h2 className="flex items-center gap-3 font-display text-lg font-bold">
    <span className="rounded-md bg-doc-soft px-2 py-1 font-mono text-xs text-doc">{label}</span>{title}
  </h2>;
}

function Preview({ job, record, page, move }: {
  job: BulkJob; record: number; page: number; move?: (x: number, y: number) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [message, setMessage] = useState('Preparing preview…');
  useEffect(() => {
    let stopped = false;
    let cancel: (() => void) | undefined;
    const draw = async () => {
      const pdf = await renderRecord(job, record);
      const bytes = await pdf.save();
      if (stopped) return;
      const loaded = await loadPdfForImages(new File([bytes.slice()], 'preview.pdf'));
      try {
        if (stopped) return;
        const sheet = await loaded.document.getPage(page);
        const base = sheet.getViewport({ scale: 1 });
        const viewport = sheet.getViewport({ scale: 1200 / Math.max(base.width, base.height) });
        const target = document.createElement('canvas');
        target.width = Math.max(1, Math.ceil(viewport.width));
        target.height = Math.max(1, Math.ceil(viewport.height));
        const task = sheet.render({ canvas: target, viewport });
        cancel = () => task.cancel();
        await task.promise;
        const visible = canvas.current;
        if (!stopped && visible) {
          visible.width = target.width;
          visible.height = target.height;
          visible.getContext('2d')?.drawImage(target, 0, 0);
          setMessage('');
        }
      } finally {
        cancel = undefined;
        await loaded.destroy();
      }
    };
    setMessage('Preparing preview…');
    const timer = setTimeout(() => {
      draw().catch(error => {
        if (!stopped) setMessage(error instanceof Error && /^(Text |A mapped)/.test(error.message)
          ? error.message : 'Preview failed. Check the template and mapped values.');
      });
    }, 180);
    return () => { stopped = true; clearTimeout(timer); cancel?.(); };
  }, [job, record, page]);

  return (
    <div className="grid min-h-52 place-items-center rounded-xl border border-line bg-paper p-3">
      {message && <p role="status" className="text-sm text-ink-soft">{message}</p>}
      <canvas ref={canvas} aria-label={'Record ' + (record + 1) + ', page ' + page}
        className={message ? 'hidden' : 'block max-h-[65vh] max-w-full bg-paper-2 shadow-md ' + (move ? 'cursor-crosshair' : '')}
        onClick={event => {
          const box = event.currentTarget.getBoundingClientRect();
          move?.(Math.round((event.clientX - box.left) / box.width * 1000) / 10,
            Math.round((event.clientY - box.top) / box.height * 1000) / 10);
        }} />
    </div>
  );
}

export function BulkPdfGeneratorTool() {
  const [table, setTable] = useState<BulkTable>();
  const [template, setTemplate] = useState<BulkTemplate>();
  const [columns, setColumns] = useState<number[]>([]);
  const [positions, setPositions] = useState<TextPlacement[]>([]);
  const [current, setCurrent] = useState(-1);
  const [record, setRecord] = useState(0);
  const [page, setPage] = useState(1);
  const [pattern, setPattern] = useState('document-{row}');
  const [combine, setCombine] = useState(false);
  const [result, setResult] = useState<BulkResult>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [revision, setRevision] = useState(0);
  const output = useRef<HTMLDivElement>(null);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  const busy = progress !== null;
  useEffect(() => {
    if (result || error || (busy && window.matchMedia('(min-width: 640px)').matches)) {
      output.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [busy, result, error]);
  const job = useMemo(() => template && table ? { template, table, columns, positions, pattern } : null,
    [template, table, columns, positions, pattern]);
  const check = useMemo(() => {
    if (!job) return null;
    try { return { names: validateJob(job) }; }
    catch (issue) { return { error: (issue as Error).message }; }
  }, [job]);

  function invalidate() {
    setResult(undefined);
    setError('');
  }

  function reset() {
    setRevision(value => value + 1);
    invalidate();
    setTable(undefined);
    setTemplate(undefined);
    setColumns([]);
    setPositions([]);
    setPattern('document-{row}');
    setCombine(false);
    setCurrent(-1);
    setPage(1);
    setRecord(0);
  }

  async function select(file: File, csv: boolean) {
    setLoading(true);
    invalidate();
    setPositions([]);
    setCurrent(-1);
    setRecord(0);
    setPage(1);
    if (csv) setTable(undefined);
    else setTemplate(undefined);
    try {
      if (csv && (!/\.csv$/i.test(file.name) || file.size > 1000000)) throw new Error('Choose a UTF-8 .csv file up to 1 MB.');
      if (!csv && file.size > 5000000) throw new Error('Choose a template up to 5 MB.');
      const bytes = await file.arrayBuffer();
      const data = csv ? parseBulkCsv(new TextDecoder('utf-8', { fatal: true }).decode(bytes)) : table;
      const pdf = csv ? template : await readTemplate(bytes);
      setTable(data);
      setTemplate(pdf);
      setColumns(pdf && data ? matchFields(pdf.fields, data.headers) : []);
    } catch (issue) {
      setError(issue instanceof TypeError ? 'Check the file format. CSV must be encoded as UTF-8.' : (issue as Error).message);
    } finally { setLoading(false); }
  }

  function update(index: number, change: Partial<TextPlacement>) {
    invalidate();
    setPositions(positions.map((item, i) => i === index ? { ...item, ...change } : item));
  }

  async function generate() {
    if (!job || busy) return;
    invalidate();
    const abort = new AbortController();
    controller.current = abort;
    setProgress(0);
    try {
      const access = await fetch('/api/pro/access', { cache: 'no-store', redirect: 'error', signal: abort.signal });
      if (access.status !== 200) throw new Error('Pro access could not be confirmed. Check your account and retry.');
      const batch = await generateBatch(job, combine, abort.signal, setProgress);
      if (!abort.signal.aborted) setResult(batch);
    } catch (issue) {
      setError(abort.signal.aborted ? 'Generation canceled. Your settings are unchanged.' :
        issue instanceof TypeError ? 'Could not complete the batch. Check your connection and template.' : (issue as Error).message);
    } finally {
      controller.current = null;
      setProgress(null);
    }
  }

  return (
    <div className="space-y-5">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Step label="01" title="Source files" />
          <button type="button" className={button} disabled={loading || busy} onClick={reset}><RotateCcw size={16} /> Reset</button>
        </div>
        <div key={revision} className="grid gap-3 sm:grid-cols-2">
          <FileDropzone multiple={false} disabled={loading || busy} accept={['text/csv','application/vnd.ms-excel','text/plain','application/csv']}
            title={table ? 'Replace CSV' : 'Add CSV data'} hint={table ? count(table.rows.length, 'record') + ' · ' + count(table.headers.length, 'column') : 'UTF-8 with headers · Up to 100 records · 1 MB'}
            onFiles={files => select(files[0], true)} />
          <FileDropzone multiple={false} disabled={loading || busy} accept={['application/pdf']}
            title={template ? 'Replace PDF' : 'Add PDF template'} hint={template ? count(template.pages, 'page') + ' · ' + count(template.fields.length, 'text field') : 'Flat PDF or text form · Up to 10 pages · 5 MB'}
            onFiles={files => select(files[0], false)} />
        </div>
        {loading && <p role="status">Reading file…</p>}
        {!job && <p className="text-sm text-ink-soft">Files stay in this tab. Use an unsigned PDF and single-line Western text. Export Excel sheets as CSV first.</p>}
      </section>
      {job && table && template && (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <fieldset disabled={busy} className={panel}>
            <Step label="02" title="Match your columns" />
            <p className="flex items-center gap-2 text-sm text-ink-soft"><Table2 size={16} /> {count(table.headers.length, 'column')} · {count(template.fields.length, 'editable field')}</p>
            {template.fields.map((field, i) => (
              <label key={field.name} className="block break-words text-sm font-semibold">
                {field.name}{field.required && ' (required)'}
                <select className={control} value={columns[i]} onChange={event => {
                  invalidate();
                  setColumns(columns.map((value, index) => index === i ? Number(event.target.value) : value));
                }}>
                  <option value={-1}>Keep template value</option>
                  {table.headers.map((header, col) => <option key={header} value={col}>{header}</option>)}
                </select>
              </label>
            ))}
            <p className="text-sm text-ink-soft">Add a column as text, then tap the preview to position it. Left and top are percentages of the visible page.</p>
            {positions.map((pos, i) => (
              <div key={i} className={'space-y-2 rounded-xl border p-3 ' + (i === current ? 'border-doc bg-doc-soft' : 'border-line')}>
                <div className="flex justify-between gap-2">
                  <button className={button} aria-pressed={current === i} onClick={() => { setCurrent(i); setPage(pos.page); }}>
                    {current === i ? 'Positioning' : 'Position'} · Page {pos.page}
                  </button>
                  <button aria-label={'Remove text ' + (i + 1)} className={button} onClick={() => {
                    invalidate(); setPositions(positions.filter((_, index) => index !== i)); setCurrent(-1);
                  }}><X size={16} /></button>
                </div>
                <select aria-label={'Column for text ' + (i + 1)} className={control} value={pos.column}
                  onChange={event => update(i, { column: Number(event.target.value) })}>
                  {table.headers.map((header, col) => <option key={header} value={col}>{header}</option>)}
                </select>
                <div className="grid grid-cols-3 gap-2">
                  {(['x','y','size'] as const).map(key => <label key={key} className="text-xs font-semibold">
                    {{ x: 'Left %', y: 'Top %', size: 'Size pt' }[key]}
                    <input className={control} type="number" step="0.1" min={key === 'size' ? 6 : 0} max={key === 'size' ? 72 : 100}
                      value={Number.isNaN(pos[key]) ? '' : pos[key]} onChange={event => update(i, { [key]: event.target.valueAsNumber })} />
                  </label>)}
                </div>
              </div>
            ))}
            <button className={button} disabled={positions.length >= 50} onClick={() => {
              invalidate(); setCurrent(positions.length);
              setPositions([...positions, { column: 0, page, size: 12, x: 10, y: 10 + positions.length % 10 * 6 }]);
            }}><Plus size={16} /> Add text on page {page}</button>
          </fieldset>
          <section className={panel}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold"><FileText className="text-doc" size={20} /> Preview</h2>
              <div className="flex flex-wrap gap-2">
                <select className={picker} aria-label="Record" value={record} onChange={event => setRecord(Number(event.target.value))}>
                  {table.rows.map((_, i) => <option key={i} value={i}>Record {i + 1}</option>)}
                </select>
                <select className={picker} aria-label="Page" value={page} onChange={event => { setPage(Number(event.target.value)); setCurrent(-1); }}>
                  {Array.from({ length: template.pages }, (_, i) => <option key={i} value={i + 1}>Page {i + 1}</option>)}
                </select>
              </div>
            </div>
            <Preview job={job} record={record} page={page}
              move={!busy && current >= 0 ? (x, y) => update(current, { x, y }) : undefined} />
            {current >= 0 && <p className="break-words text-sm text-doc">Tap to move “{table.headers[positions[current].column]}” on page {page}.</p>}
          </section>
          <fieldset className={panel + ' lg:col-span-2'} disabled={busy}>
            <Step label="03" title="Name and generate" />
            <label className="block text-sm font-semibold">Filename pattern
              <input className={control} value={pattern} autoComplete="off" maxLength={180}
                onChange={event => { invalidate(); setPattern(event.target.value); }} />
            </label>
            <div className="flex max-h-36 flex-wrap gap-2 overflow-auto">
              {['row', ...table.headers.filter(header => header !== 'row')].map(name => (
                <button className={button + ' max-w-full break-all font-mono'} key={name} onClick={() => { invalidate(); setPattern(pattern + '{' + name + '}'); }}>
                  {'{' + name + '}'}
                </button>
              ))}
            </div>
            <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
              <input type="checkbox" className="h-5 w-5" checked={combine} onChange={event => { invalidate(); setCombine(event.target.checked); }} />
              Also create one combined PDF in CSV order
            </label>
            <p className="text-sm text-ink-soft">Forms are flattened. Maximum 200 pages and 30 MB of individual PDFs per batch.</p>
            {check?.error && <p role="status" className="break-words text-sm text-gold">{check.error}</p>}
            {check?.names && <p className="break-all font-mono text-sm text-ink-soft">{check.names[record]} · {count(template.pages * table.rows.length, 'total page')}</p>}
            {!busy && <PrimaryAction className={primary} disabled={!check?.names || loading} dock={Boolean(check?.names) && !result}
              onClick={generate}>Generate {table.rows.length} {table.rows.length === 1 ? 'PDF' : 'PDFs'}</PrimaryAction>}
          </fieldset>
        </div>
      )}
      <div ref={output} className="scroll-mt-20 empty:hidden">
        {busy && <div className={panel}>
          <p role="status">Preparing batch · {progress} of {table?.rows.length}</p>
          <progress className="w-full" value={progress ?? 0} max={table?.rows.length} />
          <PrimaryAction type="button" aria-label="Cancel" className={primary} onClick={() => controller.current?.abort()}>
            Cancel <span className="font-mono text-sm sm:hidden">{progress} / {table?.rows.length}</span>
          </PrimaryAction>
        </div>}
        {error && <p role="alert" className="break-words rounded-xl border border-stamp/30 bg-paper-2 p-4 text-stamp">{error}</p>}
        {result && <section className={panel}>
          <Step label="04" title="Save your files" />
          <button className={primary} onClick={() => downloadBlob(result.zip, 'documents.zip')}><Download size={18} /> Download ZIP · {formatBytes(result.zip.size)}</button>
          {result.combined && <button className={button} onClick={() => downloadBlob(result.combined!, 'combined.pdf')}>Download combined PDF</button>}
          <div className="grid max-h-72 gap-2 overflow-y-auto sm:grid-cols-2">
            {result.files.map(file => <button key={file.name} className={button + ' break-all'} onClick={() => downloadBlob(file.blob, file.name)}>
              <Download className="shrink-0" size={16} />{file.name}
            </button>)}
          </div>
        </section>}
      </div>
    </div>
  );
}

import { expect, it } from 'vitest';
import { PDFDocument, degrees } from 'pdf-lib';
import { unzipSync } from 'fflate';
import type { BulkJob } from '@/lib/types';
import { matchFields, outputNames, parseBulkCsv, validateJob } from './bulkCsv';
import { generateBatch, placement, readTemplate, renderRecord } from './bulkPdf';
import { requireTool } from '@/lib/data/tools';
import { buildToolSchema } from './toolSchema';

const table = parseBulkCsv('ID,Name\n001,Ana\n002,Sam');
const position = { column: 0, page: 2, x: 10, y: 20, size: 12 };

async function job(): Promise<BulkJob> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([300, 400]);
  const field = doc.getForm().createTextField('name');
  field.enableRequired();
  field.addToPage(page, { x: 20, y: 250, width: 100, height: 20 });
  doc.addPage([280, 400]).setRotation(degrees(90));
  const template = await readTemplate((await doc.save()).slice().buffer);
  return { template, table, columns: matchFields(template.fields, table.headers), positions: [position], pattern: 'award-{ID}' };
}

it('parses BOM, CRLF, quotes, literal formulas, newlines and leading zeros', () => {
  expect(parseBulkCsv('\ufeffID,Name,Text\r\n001,"Jo, ""Jane""","line\r\n2"\r\n002,=3+2,\n').rows)
    .toEqual([['001', 'Jo, "Jane"', 'line\n2'], ['002', '=3+2', '']]);
});

it('rejects malformed CSV and excessive batches', () => {
  for (const input of ['A,a\n1,2', 'A,\n1,2', 'A,B\n1', 'A\n"oops', 'A\n"abc"x', 'A\nx"y', 'A\n', 'A\n' + '1\n'.repeat(101)]) {
    expect(() => parseBulkCsv(input)).toThrow();
  }
});

it('generates safe unique names and reports collisions after sanitizing', () => {
  expect(outputNames(table, '../{ID}-{row}.pdf')).toEqual(['_001-1.pdf', '_002-2.pdf']);
  expect(() => outputNames(table, '{unknown}')).toThrow(/Unknown/);
  expect(() => outputNames(table, 'CON')).toThrow();
  expect(() => outputNames(parseBulkCsv('Name\nA/B\na:b'), '{Name}')).toThrow(/share/);
});

it('maps columns and identifies missing required inputs before generation', async () => {
  const data = await job();
  expect(data.columns).toEqual([1]);
  expect(validateJob(data)).toEqual(['award-001.pdf','award-002.pdf']);
  expect(() => validateJob({ ...data, columns: [-1] })).toThrow(/required/);
  expect(() => validateJob({ ...data, table: parseBulkCsv('ID,Name\n1,') })).toThrow(/Record 1/);
});

it('converts rotated and cropped preview coordinates to PDF points', () => {
  const box = { x: 20, y: 30, width: 300, height: 400 };
  expect(placement(box, 0, position, 10)).toMatchObject({ x: 50, y: 338 });
  expect(placement(box, 90, position, 10)).toMatchObject({ x: 92, y: 70 });
  expect(placement(box, 180, position, 10)).toMatchObject({ x: 290, y: 122 });
  expect(placement(box, 270, position, 10)).toMatchObject({ x: 248, y: 390 });
  expect(() => placement(box, 0, position, 300)).toThrow(/fit/);
});

it('exports isolated flattened records, ordered combined pages and matching ZIP bytes', async () => {
  const data = await job();
  const seen: number[] = [];
  const batch = await generateBatch(data, true, new AbortController().signal, n => seen.push(n));
  expect(seen).toEqual([1, 2]);
  const archive = unzipSync(new Uint8Array(await batch.zip.arrayBuffer()));
  expect(Object.keys(archive)).toEqual(['award-001.pdf', 'award-002.pdf']);
  for (const file of batch.files) {
    const bytes = new Uint8Array(await file.blob.arrayBuffer());
    expect(archive[file.name]).toEqual(bytes);
    const pdf = await PDFDocument.load(bytes);
    expect(pdf.getForm().getFields()).toHaveLength(0);
    expect(pdf.getPageCount()).toBe(2);
  }
  const merged = await PDFDocument.load(await batch.combined!.arrayBuffer());
  expect(merged.getPages().map(page => page.getRotation().angle)).toEqual([0, 90, 0, 90]);
  expect((await PDFDocument.load(data.template.bytes)).getForm().getTextField('name').getText()).toBeUndefined();
});

it('preflights unsupported glyphs and overflow across all records', async () => {
  const data = await job();
  for (const text of ['雪', 'W'.repeat(100)]) {
    const invalid = { ...data, table: parseBulkCsv('ID,Name\n1,Ana\n2,' + text) };
    await expect(generateBatch(invalid, false, new AbortController().signal, () => {})).rejects.toThrow(/Record 2/);
  }
});

it('allows flat manual placement and rejects unreadable input', async () => {
  const doc = await PDFDocument.create();
  doc.addPage();
  const template = await readTemplate((await doc.save()).slice().buffer);
  const pdf = await renderRecord({ template, table, columns: [], positions: [{ ...position, page: 1 }], pattern: '{ID}' }, 0);
  expect(pdf.getPageCount()).toBe(1);
  await expect(readTemplate(new ArrayBuffer(4))).rejects.toThrow(/Cannot open/);
});

it('cancels between records without publishing partial output', async () => {
  const controller = new AbortController();
  await expect(generateBatch(await job(), true, controller.signal, () => controller.abort())).rejects.toMatchObject({ name: 'AbortError' });
});

it('keeps free offers off Pro metadata', () => {
  const [schema] = buildToolSchema(requireTool('bulk-pdf-generator'));
  expect(schema).toMatchObject({ '@type': 'WebPage' });
  expect(schema).not.toHaveProperty('isAccessibleForFree');
  expect(schema).not.toHaveProperty('offers');
  expect(buildToolSchema(requireTool('merge-pdf'))[0]).toMatchObject({ isAccessibleForFree: true });
});

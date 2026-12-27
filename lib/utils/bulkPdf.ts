import type { PDFDocument, PDFFont } from 'pdf-lib';
import type { BulkJob, BulkResult, BulkTemplate, TextPlacement } from '@/lib/types';
import { validateJob } from './bulkCsv';

export async function readTemplate(bytes: ArrayBuffer): Promise<BulkTemplate> {
  if (!bytes.byteLength || bytes.byteLength > 5_000_000) throw new Error('Choose a nonempty PDF up to 5 MB.');
  const { PDFDocument, PDFName, PDFTextField, PDFSignature } = await import('pdf-lib');
  const doc = await PDFDocument.load(bytes, { updateMetadata: false }).catch(() => {
    throw new Error('Cannot open this PDF. Choose a valid, unprotected template.');
  });
  const pages = doc.getPageCount();
  if (!pages || pages > 10) throw new Error('Use a template with 1 to 10 pages.');
  if (doc.catalog.AcroForm()?.has(PDFName.of('XFA'))) throw new Error('XFA forms are unsupported. Use a standard PDF.');
  const fields: BulkTemplate['fields'] = [];
  for (const field of doc.getForm().getFields()) {
    if (field instanceof PDFSignature) throw new Error('Use an unsigned template without signature fields.');
    if (field instanceof PDFTextField && !field.isReadOnly() && !field.isPassword() && !field.isRichFormatted()) {
      fields.push({ name: field.getName(), required: field.isRequired() });
    } else if (!field.isReadOnly()) {
      throw new Error('Use a flat PDF or a form with standard text fields only.');
    }
  }
  if (fields.length > 100) throw new Error('Use a template with at most 100 fields.');
  return { bytes, fields, pages };
}

export function placement(box: { x: number; y: number; width: number; height: number },
  angle: number, pos: TextPlacement, textWidth: number) {
  const rotation = ((angle % 360) + 360) % 360;
  const rotated = rotation === 90 || rotation === 270;
  const width = rotated ? box.height : box.width;
  const height = rotated ? box.width : box.height;
  const left = width * pos.x / 100;
  const baseline = height * pos.y / 100 + pos.size;
  if (![0, 90, 180, 270].includes(rotation) || ![left, baseline, pos.size].every(Number.isFinite) ||
    pos.size < 6 || pos.size > 72 || pos.x < 0 || pos.y < 0 || left + textWidth > width ||
    baseline + pos.size * 0.25 > height) {
    throw new Error('Text does not fit on page ' + pos.page + '. Move it or adjust the font size (6–72 pt).');
  }
  const x = rotation === 90 ? baseline : rotation === 180 ? width - left : rotation === 270 ? height - baseline : left;
  const y = rotation === 90 ? left : rotation === 180 ? baseline : rotation === 270 ? width - left : height - baseline;
  return { x: box.x + x, y: box.y + y, rotation };
}

function measure(font: PDFFont, text: string, size: number) {
  try {
    return font.widthOfTextAtSize(text, size);
  } catch {
    throw new Error('A mapped value contains characters outside the standard Western font.');
  }
}

function layout(doc: PDFDocument, font: PDFFont, job: BulkJob, index: number) {
  const row = job.table.rows[index];
  const form = doc.getForm();
  const fields = job.template.fields.map(({ name }, i) => {
    const field = form.getTextField(name);
    const value = row[job.columns[i]];
    if (value === undefined) return null;
    const max = field.getMaxLength();
    const unit = measure(font, value, 1);
    let size = 12;
    for (const widget of field.acroField.getWidgets()) {
      const { width, height } = widget.getRectangle();
      size = Math.min(size, (width - 6) / Math.max(unit, 0.01), (height - 4) / 1.2);
    }
    if (size < 6 || (max !== undefined && value.length > max)) {
      throw new Error('Text is too long for “' + name + '”.');
    }
    return { field, value, size };
  });
  const marks = job.positions.map(pos => {
    const text = row[pos.column];
    const page = doc.getPage(pos.page - 1);
    const point = placement(page.getCropBox(), page.getRotation().angle, pos, measure(font, text, pos.size));
    return { page, text, size: pos.size, ...point };
  });
  return { fields, marks };
}

async function load(job: BulkJob) {
  const { PDFDocument, StandardFonts, degrees } = await import('pdf-lib');
  const doc = await PDFDocument.load(job.template.bytes, { updateMetadata: false });
  const font = await doc.embedFont(StandardFonts.Helvetica);
  return { doc, font, degrees };
}

export async function renderRecord(job: BulkJob, index: number) {
  const { doc, font, degrees } = await load(job);
  const { fields, marks } = layout(doc, font, job, index);
  for (const mapped of fields) {
    if (!mapped) continue;
    const { field, value, size } = mapped;
    field.setText(value);
    field.acroField.setDefaultAppearance('/Helvetica ' + size.toFixed(2) + ' Tf 0 g');
    field.updateAppearances(font);
  }
  doc.getForm().flatten();
  for (const { page, text, x, y, rotation, size } of marks) {
    page.drawText(text, { x, y, size, font, rotate: degrees(rotation) });
  }
  return doc;
}

export async function generateBatch(job: BulkJob, combine: boolean, signal: AbortSignal,
  progress: (count: number) => void): Promise<BulkResult> {
  const names = validateJob(job);
  signal.throwIfAborted();
  const { doc, font } = await load(job);
  const { PDFDocument } = await import('pdf-lib');
  const merged = combine ? await PDFDocument.create() : undefined;
  const entries: Record<string, Uint8Array> = Object.create(null);
  const files: BulkResult['files'] = [];
  let total = 0;
  for (let i = 0; i < names.length; i++) {
    try {
      layout(doc, font, job, i);
    } catch (error) {
      throw new Error('Record ' + (i + 1) + ': ' + (error instanceof Error ? error.message : 'Cannot lay out this row.'));
    }
  }
  for (let i = 0; i < names.length; i++) {
    signal.throwIfAborted();
    const record = await renderRecord(job, i).catch(() => {
      throw new Error('Record ' + (i + 1) + ' could not be filled. Check the template and field values.');
    });
    const bytes = await record.save();
    total += bytes.byteLength;
    if (total > 30_000_000) throw new Error('Individual PDFs exceed 30 MB in total. Split the CSV into smaller batches.');
    entries[names[i]] = bytes;
    files.push({ name: names[i], blob: new Blob([bytes.slice()], { type: 'application/pdf' }) });
    if (merged) {
      const pages = await merged.copyPages(record, record.getPageIndices());
      for (const page of pages) merged.addPage(page);
    }
    progress(i + 1);
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  signal.throwIfAborted();
  const combined = merged ? new Blob([(await merged.save()).slice()], { type: 'application/pdf' }) : undefined;
  const { zipSync } = await import('fflate');
  signal.throwIfAborted();
  const zip = new Blob([zipSync(entries, { level: 0 }).slice()], { type: 'application/zip' });
  return { files, combined, zip };
}

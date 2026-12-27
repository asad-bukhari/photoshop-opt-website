import type { BulkJob, BulkTable } from '@/lib/types';

export function parseBulkCsv(source: string): BulkTable {
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (text.includes('\0')) throw new Error('Export your spreadsheet as UTF-8 CSV.');
  const records: string[][] = [];
  let record: string[] = [];
  let value = '';
  let quoted = false;
  let closed = false;

  for (let i = 0; i <= text.length; i++) {
    const char = text[i] ?? '\n';
    if (quoted) {
      if (char !== '"') value += char;
      else if (text[i + 1] === '"') {
        value += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (char === ',' || char === '\n') {
      if (char === '\n' && !record.length && !value && !closed) continue;
      record.push(value);
      if (record.length > 100) throw new Error('Use at most 100 columns.');
      value = '';
      closed = false;
      if (char === '\n') {
        records.push(record);
        if (records.length > 101) throw new Error('Split the CSV into batches of up to 100 records.');
        record = [];
      }
    } else if (closed || (char === '"' && value)) {
      throw new Error('Unexpected character around quotes in CSV row ' + (records.length + 1) + '.');
    } else if (char === '"') quoted = true;
    else value += char;
    if (value.length > 4096) throw new Error('Keep each CSV cell within 4,096 characters.');
  }
  if (quoted) throw new Error('Unclosed quote in CSV row ' + (records.length + 1) + '.');
  const headers = (records.shift() ?? []).map(cell => cell.trim());
  if (!headers.length || headers.some(name => !name || name.length > 100 || /[{}\n]/.test(name))) {
    throw new Error('Give each column a short header without braces or line breaks.');
  }
  if (new Set(headers.map(name => name.toLowerCase())).size !== headers.length) {
    throw new Error('Column headers must be unique.');
  }
  if (!records.length) throw new Error('Add at least one data row below the headers.');
  const invalid = records.findIndex(row => row.length !== headers.length);
  if (invalid >= 0) throw new Error('CSV row ' + (invalid + 2) + ' must have ' + headers.length + ' cells.');
  return { headers, rows: records };
}

export function matchFields(fields: BulkJob['template']['fields'], headers: string[]) {
  return fields.map(field => headers.findIndex(header => header.toLowerCase() === field.name.trim().toLowerCase()));
}

export function outputNames(table: BulkTable, pattern: string) {
  const seen = new Map<string, number>();
  if (!pattern.trim() || /[{}]/.test(pattern.replace(/\{[^{}]+\}/g, ''))) {
    throw new Error('Enter a filename pattern with complete placeholders.');
  }
  return table.rows.map((row, i) => {
    const expanded = pattern.replace(/\{([^{}]+)\}/g, (_, key: string) => {
      if (key === 'row') return String(i + 1);
      const col = table.headers.indexOf(key);
      if (col < 0) throw new Error('Unknown filename placeholder {' + key + '}.');
      if (!row[col].trim()) throw new Error('Record ' + (i + 1) + ' needs a value for ' + key + '.');
      return row[col];
    });
    const base = expanded.normalize('NFKC').replace(/\.pdf$/i, '')
      .replace(/[<>:"/\\|?*\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g, '_')
      .replace(/^[. ]+|[. ]+$/g, '');
    if (!base || /^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(base) || new TextEncoder().encode(base).length > 180) {
      throw new Error('Choose a shorter, valid filename for record ' + (i + 1) + '.');
    }
    const key = base.toLowerCase();
    if (seen.has(key)) throw new Error('Records ' + seen.get(key) + ' and ' + (i + 1) + ' share a filename. Add {row}.');
    seen.set(key, i + 1);
    return base + '.pdf';
  });
}

export function validateJob(job: BulkJob) {
  const { template, table, columns, positions } = job;
  if (template.pages * table.rows.length > 200) throw new Error('Split this batch into groups of at most 200 output pages.');
  if (!positions.length && !columns.some(index => index >= 0)) throw new Error('Map a field or add text to the page.');
  template.fields.forEach((field, i) => {
    if (field.required && !(columns[i] >= 0)) throw new Error('Map the required field “' + field.name + '”.');
  });
  const used = new Set([...columns.filter(index => index >= 0), ...positions.map(p => p.column)]);
  table.rows.forEach((row, i) => {
    for (const col of used) {
      if (!row[col]?.trim()) throw new Error('Record ' + (i + 1) + ' is missing ' + table.headers[col] + '.');
      if (/[\x00-\x1f\x7f]/.test(row[col])) throw new Error('Use single-line text for ' + table.headers[col] + ' in record ' + (i + 1) + '.');
    }
  });
  return outputNames(table, job.pattern);
}

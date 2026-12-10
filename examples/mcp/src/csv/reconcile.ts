import { parse } from 'csv-parse/sync';
import { z } from 'zod';
import { ToolError } from '../tool-result.js';

const MAX_BYTES = 80 * 1024;
const MAX_ROWS = 1000;
const MAX_PREVIEW = 120;

export const inputSchema = z.strictObject({
  leftCsv: z.string().min(1).max(MAX_BYTES),
  rightCsv: z.string().min(1).max(MAX_BYTES),
  keyColumn: z.string().min(1).max(120),
  compareColumns: z.array(z.string().min(1).max(120)).min(1).max(8),
  delimiter: z.enum([',', ';']).default(','),
  limit: z.number().int().min(1).max(40).default(20),
});

const differenceSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('duplicate_key'), key: z.string(),
    leftCount: z.number().int(), rightCount: z.number().int(),
  }),
  z.object({ kind: z.literal('left_only'), key: z.string(), leftRecord: z.number().int() }),
  z.object({ kind: z.literal('right_only'), key: z.string(), rightRecord: z.number().int() }),
  z.object({
    kind: z.literal('changed'), key: z.string(),
    leftRecord: z.number().int(), rightRecord: z.number().int(),
    fields: z.array(z.object({
      column: z.string(), left: z.string(), right: z.string(), truncated: z.boolean(),
    })),
  }),
]);

export const reportSchema = z.object({
  leftRows: z.number().int(),
  rightRows: z.number().int(),
  summary: z.object({
    unchanged: z.number().int(),
    changed: z.number().int(),
    left_only: z.number().int(),
    right_only: z.number().int(),
    duplicate_key: z.number().int(),
  }),
  details: z.array(differenceSchema),
  detailsOmitted: z.number().int(),
});

interface Row {
  record: number;
  count: number;
  values: string[];
}

function readTable(text: string, side: 'Left' | 'Right', columns: string[], delimiter: string) {
  if (Buffer.byteLength(text, 'utf8') > MAX_BYTES) {
    throw new ToolError('CSV_TOO_LARGE', `${side} CSV exceeds 80 KiB of UTF-8 text.`);
  }

  let records: string[][];
  try {
    records = parse(text, {
      bom: true,
      delimiter,
      skip_empty_lines: true,
      max_record_size: 8192,
    });
  } catch {
    throw new ToolError('INVALID_CSV', `${side} CSV could not be parsed. Check the delimiter, quotes and column counts.`);
  }

  const [header, ...data] = records;
  if (!header || header.length > 40 || header.some((name) => !name.trim()) || new Set(header).size !== header.length) {
    throw new ToolError('INVALID_HEADER', `${side} CSV needs a header with 1 to 40 distinct, non-empty columns.`);
  }
  if (data.length > MAX_ROWS) {
    throw new ToolError('TOO_MANY_ROWS', `${side} CSV exceeds 1,000 data records. Compare a smaller export.`);
  }

  const indices = columns.map((column) => {
    const index = header.indexOf(column);
    if (index === -1) throw new ToolError('MISSING_COLUMN', `${side} CSV has no column named "${column}".`);
    return index;
  });
  const [keyIndex, ...valueIndices] = indices;
  const rows = new Map<string, Row>();
  for (const [index, fields] of data.entries()) {
    const key = fields[keyIndex];
    const record = index + 2;
    if (!key.trim() || key.length > 120) {
      throw new ToolError('INVALID_KEY', `${side} record ${record} needs a non-blank key of at most 120 characters.`);
    }
    const previous = rows.get(key);
    if (previous) previous.count += 1;
    else rows.set(key, { record, count: 1, values: valueIndices.map((field) => fields[field]) });
  }

  return { rows, count: data.length };
}

export function reconcile(input: z.infer<typeof inputSchema>): z.infer<typeof reportSchema> {
  const columns = [input.keyColumn, ...input.compareColumns];
  if (new Set(columns).size !== columns.length) {
    throw new ToolError('INVALID_COLUMNS', 'Select distinct comparison columns and exclude the key column.');
  }

  const left = readTable(input.leftCsv, 'Left', columns, input.delimiter);
  const right = readTable(input.rightCsv, 'Right', columns, input.delimiter);
  const keys = new Set([...left.rows.keys(), ...right.rows.keys()]);
  const summary = { unchanged: 0, changed: 0, left_only: 0, right_only: 0, duplicate_key: 0 };
  const details: z.infer<typeof differenceSchema>[] = [];
  let detailsOmitted = 0;

  for (const key of [...keys].sort()) {
    const before = left.rows.get(key);
    const after = right.rows.get(key);
    const difference = compare(key, before, after, input.compareColumns);
    if (!difference) {
      summary.unchanged += 1;
      continue;
    }

    summary[difference.kind] += 1;
    if (details.length < input.limit) details.push(difference);
    else detailsOmitted += 1;
  }

  return { leftRows: left.count, rightRows: right.count, summary, details, detailsOmitted };
}

function compare(
  key: string, left: Row | undefined, right: Row | undefined, columns: string[],
): z.infer<typeof differenceSchema> | undefined {
  const leftCount = left?.count ?? 0;
  const rightCount = right?.count ?? 0;
  if (leftCount > 1 || rightCount > 1) return { kind: 'duplicate_key', key, leftCount, rightCount };
  if (!left && right) return { kind: 'right_only', key, rightRecord: right.record };
  if (!right && left) return { kind: 'left_only', key, leftRecord: left.record };
  if (!left || !right) return;

  const fields = columns.flatMap((column, index) => {
    const before = left.values[index];
    const after = right.values[index];
    if (before === after) return [];
    return [{
      column,
      left: before.slice(0, MAX_PREVIEW),
      right: after.slice(0, MAX_PREVIEW),
      truncated: Math.max(before.length, after.length) > MAX_PREVIEW,
    }];
  });

  if (fields.length) {
    return { kind: 'changed', key, leftRecord: left.record, rightRecord: right.record, fields };
  }
}

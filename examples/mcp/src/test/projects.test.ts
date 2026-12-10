import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { reportSchema } from '../csv/reconcile.js';
import { connectTo, fixtureCsv, runOperator } from '../example-client.js';
import { reviewSchema, submitResultSchema } from '../review/store.js';
import { searchResultSchema } from '../runbooks/library.js';

const proposal = {
  idempotencyKey: 'sandbox-notice-7',
  title: 'Review a sample notice',
  proposedAction: 'Ask the training group to review the new handoff checklist.',
};

test('runbooks: list the resource, search with citations and verify the excerpt against the resource', async (t) => {
  const client = await connectTo('runbooks');
  t.after(() => client.close());
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((tool) => tool.name), ['search_runbooks']);
  assert.ok(tools[0].outputSchema);
  assert.equal(tools[0].annotations?.readOnlyHint, true);

  const { resources } = await client.listResources();
  assert.deepEqual(resources.map((resource) => resource.uri), [
    'runbook:///returns.md', 'runbook:///shift-handoff.md',
  ]);
  const reply = await client.callTool({ name: 'search_runbooks', arguments: { query: 'damaged parcel' } });
  assert.ok(!reply.isError);
  const { matches, searchedDocuments } = searchResultSchema.parse(reply.structuredContent);
  assert.equal(searchedDocuments, 2);
  assert.equal(matches.length, 1);
  const [match] = matches;
  assert.equal(match.uri, resources[0].uri);
  assert.deepEqual([match.startLine, match.endLine], [4, 6]);
  const { contents: [resource] } = await client.readResource({ uri: match.uri });
  assert.ok(resource && 'text' in resource);
  assert.equal(match.quote, resource.text.split(/\r?\n/).slice(3, 6).join('\n'));

  const missing = await client.callTool({ name: 'search_runbooks', arguments: { query: 'volcano' } });
  assert.deepEqual(searchResultSchema.parse(missing.structuredContent).matches, []);
  const repeated = await client.callTool({ name: 'search_runbooks', arguments: { query: 'DÁMAGED parcel' } });
  assert.deepEqual(repeated.structuredContent, reply.structuredContent);
});

test('runbooks: a client cannot use resource reads to choose a file', async (t) => {
  const client = await connectTo('runbooks', [], true);
  t.after(() => client.close());
  assert.equal((await client.listTools()).tools[0].name, 'search_runbooks');
  await assert.rejects(client.readResource({ uri: 'runbook:///unregistered.md' }));
  await assert.rejects(client.readResource({ uri: 'file:///unregistered.md' }));
  assert.ok((await client.readResource({ uri: 'runbook:///returns.md' })).contents.length);
});

test('runbooks: serve the configured folder and ignore symlinks', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'menz-runbooks-'));
  const cleanup = async () => rm(folder, { recursive: true, force: true });
  let close: (() => Promise<void>) | undefined;
  t.after(async () => { await close?.(); await cleanup(); });
  await writeFile(join(folder, 'reference note.md'), '# Custom\nOne synthetic runbook.');
  await writeFile(join(folder, 'hidden.txt'), 'This filename is outside the configured Markdown collection.');
  if (process.platform !== 'win32') {
    await symlink(join(folder, 'hidden.txt'), join(folder, 'link.md'));
  }

  const client = await connectTo('runbooks', [folder]);
  close = () => client.close();
  assert.deepEqual(
    (await client.listResources()).resources.map((resource) => resource.uri),
    ['runbook:///reference%20note.md'],
  );
  const { contents } = await client.readResource({ uri: 'runbook:///reference%20note.md' });
  assert.ok(contents[0] && 'text' in contents[0]);
  assert.equal(contents[0].text, '# Custom\nOne synthetic runbook.');
});

test('CSV: keyed summary is complete even when detail rows are capped', async (t) => {
  const client = await connectTo('csv');
  t.after(() => client.close());
  const input = await fixtureCsv();
  assert.deepEqual((await client.listTools()).tools.map((tool) => tool.name), ['compare_csv']);

  const result = await client.callTool({ name: 'compare_csv', arguments: input });
  assert.ok(!result.isError);
  const full = reportSchema.parse(result.structuredContent);
  assert.deepEqual(full.summary, { unchanged: 1, changed: 1, left_only: 1, right_only: 1, duplicate_key: 1 });
  assert.deepEqual(full.details.map(({ kind, key }) => [kind, key]), [
    ['changed', '001'], ['duplicate_key', '003'], ['right_only', '004'], ['left_only', '005'],
  ]);
  assert.deepEqual(full.details[0], {
    kind: 'changed', key: '001', leftRecord: 2, rightRecord: 2,
    fields: [{ column: 'quantity', left: '12', right: '10', truncated: false }],
  });

  const capped = await client.callTool({ name: 'compare_csv', arguments: { ...input, limit: 1 } });
  const limited = reportSchema.parse(capped.structuredContent);
  assert.deepEqual(limited.summary, full.summary);
  assert.deepEqual(limited.details, full.details.slice(0, 1));
  assert.equal(limited.detailsOmitted, 3);
});

test('CSV: support BOM, CRLF, quoted newlines and a semicolon delimiter', async (t) => {
  const client = await connectTo('csv', [], true);
  t.after(() => client.close());
  const reply = await client.callTool({
    name: 'compare_csv',
    arguments: {
      leftCsv: '\ufeffid;note\r\n001;"line 1\r\nline 2; café"\r\n',
      rightCsv: 'note;id\r\n"line 1\r\nline 2; café";001\r\n',
      keyColumn: 'id', compareColumns: ['note'], delimiter: ';',
    },
  });
  const report = reportSchema.parse(reply.structuredContent);
  assert.equal(report.summary.unchanged, 1);
  assert.deepEqual(report.details, []);
});

test('CSV: malformed input, missing columns and blank keys fail before a corrected comparison', async (t) => {
  const client = await connectTo('csv');
  t.after(() => client.close());
  const input = await fixtureCsv();
  for (const [leftCsv, code] of [
    ['sku,quantity,location\n001,"12', 'INVALID_CSV'],
    ['sku,quantity\n001,12', 'MISSING_COLUMN'],
    ['sku,quantity,location\n ,12,A1', 'INVALID_KEY'],
    ['sku,sku,quantity\n001,002,12', 'INVALID_HEADER'],
  ]) {
    const reply = await client.callTool({ name: 'compare_csv', arguments: { ...input, leftCsv } });
    assert.equal(reply.isError, true);
    assert.ok(reply.content.some((block) => block.type === 'text' && block.text.startsWith(code + ':')));
    assert.equal(reply.structuredContent, undefined);
  }

  const corrected = await client.callTool({ name: 'compare_csv', arguments: input });
  assert.ok(!corrected.isError);
  assert.equal(reportSchema.parse(corrected.structuredContent).summary.changed, 1);
});

test('action review: duplicate submissions from two processes persist one request and one event', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'menz-review-'));
  const database = join(folder, 'reviews.sqlite');
  const first = await connectTo('review', [database]);
  let second: Awaited<ReturnType<typeof connectTo>> | undefined;
  t.after(async () => {
    await Promise.all([first.close(), second?.close()]);
    await rm(folder, { recursive: true, force: true });
  });
  second = await connectTo('review', [database]);
  const { tools } = await first.listTools();
  assert.deepEqual(tools.map((tool) => tool.name), ['request_action_review', 'get_action_review']);
  const request = { name: 'request_action_review', arguments: proposal };
  const responses = await Promise.all([first.callTool(request), second.callTool(request)]);
  const receipts = responses.map((response) => submitResultSchema.parse(response.structuredContent));
  assert.deepEqual(receipts.map(({ reused }) => reused).sort(), [false, true]);
  assert.equal(receipts[0].review.requestId, receipts[1].review.requestId);
  assert.equal(receipts[1].review.status, 'pending');
  assert.deepEqual(receipts[1].review.history.map(({ event }) => event), ['submitted']);

  const changed = await first.callTool({ ...request, arguments: { ...proposal, title: 'Changed proposal' } });
  assert.equal(changed.isError, true);
  assert.ok(changed.content.some((block) => block.type === 'text' && block.text.startsWith('REQUEST_CONFLICT:')));
});

test('action review: the operator records a durable decision, and retrying it adds no event', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'menz-decision-'));
  const database = join(folder, 'reviews.sqlite');
  t.after(() => rm(folder, { recursive: true, force: true }));
  const initial = await connectTo('review', [database]);
  let requestId: string;
  try {
    const result = await initial.callTool({ name: 'request_action_review', arguments: proposal });
    requestId = submitResultSchema.parse(result.structuredContent).review.requestId;
  } finally {
    await initial.close();
  }

  const pending = await runOperator(database, 'pending') as { pending: { requestId: string }[] };
  assert.deepEqual(pending.pending.map((row) => row.requestId), [requestId]);
  const args = ['decide', requestId, 'reject', 'Demo Reviewer', 'The sample wording needs revision.'];
  assert.equal(submitResultSchema.parse(await runOperator(database, ...args)).reused, false);
  assert.equal(submitResultSchema.parse(await runOperator(database, ...args)).reused, true);
  await assert.rejects(runOperator(database, 'decide', requestId, 'approve', 'Demo Reviewer', 'Changed mind'), /ALREADY_DECIDED/);

  const restarted = await connectTo('review', [database]);
  try {
    const get = { name: 'get_action_review', arguments: { requestId } };
    const result = await restarted.callTool(get);
    const review = reviewSchema.parse(result.structuredContent);
    assert.equal(review.status, 'rejected');
    assert.deepEqual(review.history.map(({ event }) => event), ['submitted', 'rejected']);
    assert.equal(review.history[1].reason, 'The sample wording needs revision.');
    const unknown = await restarted.callTool({ ...get, arguments: { requestId: randomUUID() } });
    assert.equal(unknown.isError, true);
    assert.deepEqual((await restarted.callTool(get)).structuredContent, result.structuredContent);
  } finally {
    await restarted.close();
  }
});

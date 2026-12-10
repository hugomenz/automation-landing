import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { CallToolResult } from '@modelcontextprotocol/client';
import { reportSchema } from './csv/reconcile.js';
import { connectTo, fixtureCsv, runOperator } from './example-client.js';
import { reviewSchema, submitResultSchema } from './review/store.js';
import { searchResultSchema } from './runbooks/library.js';

function toolError(result: CallToolResult) {
  assert.equal(result.isError, true);
  const error = result.content.find((block) => block.type === 'text');
  assert.ok(error);
  return error.text;
}

async function runbooks() {
  const client = await connectTo('runbooks');
  try {
    const name = 'search_runbooks';
    const args = { query: 'damaged parcel' };
    const result = await client.callTool({ name, arguments: args });
    const parsed = searchResultSchema.parse(result.structuredContent);
    const match = parsed.matches[0];
    assert.ok(match);
    const { contents: [resource] } = await client.readResource({ uri: match.uri });
    assert.ok(resource && 'text' in resource);
    assert.equal(match.quote, resource.text.split(/\r?\n/).slice(match.startLine - 1, match.endLine).join('\n'));
    const missing = await client.callTool({ name, arguments: { query: 'volcano' } });
    return {
      tool: name,
      request: args,
      result: { uri: match.uri, startLine: match.startLine, endLine: match.endLine, quote: match.quote },
      resourceRead: resource.uri,
      noMatchCount: searchResultSchema.parse(missing.structuredContent).matches.length,
    };
  } finally {
    await client.close();
  }
}

async function csv() {
  const client = await connectTo('csv');
  try {
    const name = 'compare_csv';
    const input = await fixtureCsv();
    const bad = await client.callTool({ name, arguments: { ...input, leftCsv: 'sku,quantity,location\n001,"12' } });
    const good = await client.callTool({ name, arguments: input });
    const { details, summary } = reportSchema.parse(good.structuredContent);
    const change = details.find((item) => item.kind === 'changed');
    const duplicate = details.find((item) => item.kind === 'duplicate_key');
    assert.ok(change && duplicate);
    return {
      tool: name,
      request: { keyColumn: input.keyColumn, compareColumns: input.compareColumns },
      result: { summary, change, duplicate },
      rejectedInput: toolError(bad),
    };
  } finally {
    await client.close();
  }
}

async function review() {
  const folder = await mkdtemp(join(tmpdir(), 'menz-review-demo-'));
  const database = join(folder, 'reviews.sqlite');
  try {
    const client = await connectTo('review', [database]);
    try {
      const name = 'request_action_review';
      const args = {
        idempotencyKey: 'demo-handoff-01',
        title: 'Review a sample notice',
        proposedAction: 'Ask the training group to review the new handoff checklist.',
      };
      const submitted = submitResultSchema.parse((await client.callTool({ name, arguments: args })).structuredContent);
      const retried = submitResultSchema.parse((await client.callTool({ name, arguments: args })).structuredContent);
      const conflict = await client.callTool({ name, arguments: { ...args, title: 'Different notice' } });
      const { requestId } = submitted.review;
      await runOperator(database, 'decide', requestId, 'approve', 'Demo Reviewer', 'The sample wording is ready for review.');
      const readback = await client.callTool({ name: 'get_action_review', arguments: { requestId } });
      const decided = reviewSchema.parse(readback.structuredContent);

      return {
        tool: name,
        request: args,
        result: {
          submittedStatus: submitted.review.status,
          retryReused: retried.reused,
          sameRequestId: retried.review.requestId === requestId,
          operatorDecision: decided.status,
          history: decided.history.map(({ event, actor }) => ({ event, actor })),
        },
        rejectedInput: toolError(conflict),
      };
    } finally {
      await client.close();
    }
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

const projects = { runbooks, csv, review };
const selected = process.argv[2] ?? 'all';
if (selected !== 'all' && !Object.hasOwn(projects, selected)) {
  throw new Error('Choose a project: runbooks, csv, review, or all.');
}
const entries = Object.entries(projects).filter(([key]) => selected === 'all' || selected === key);
const evidence = Object.fromEntries(await Promise.all(entries.map(async ([key, demo]) => [key, await demo()])));
process.stdout.write(JSON.stringify(evidence, null, 2) + '\n');

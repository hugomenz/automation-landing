import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fixtureMistral, liveMistral } from './adapter.mjs';
import { approvalWorkflow } from './approval.mjs';
import { deliveryNoteOcr, fieldAudio, knowledgeSearch, orderTool, queueBatch, reconcileBatch, supportAgent, ticketTriage } from './flows.mjs';
import { batchRows, completion, orderCall, sampleReplies } from './samples.mjs';

const client = (name) => fixtureMistral(sampleReplies[name]);

test('triage validates identity and category with manual review', async () => {
  assert.equal((await ticketTriage(client('ticket-triage'))).route, 'delivery');
  const wrongTicket = completion({ ticketId: 'D-18', route: 'delivery', nextStep: 'Check.' });
  await assert.rejects(() => ticketTriage(async () => wrongTicket), /TRIAGE_NEEDS_REVIEW/);
});

test('OCR decodes the demo delivery note and leaves missing fields blank', async () => {
  const result = await deliveryNoteOcr(client('delivery-note-ocr'));
  assert.deepEqual(result, { page: 1, deliveryNote: 'LS-017', cartons: 5, reviewRequired: true });
  const partial = await deliveryNoteOcr(async () => ({ pages: [{ index: 0, markdown: 'Lieferschein: LS-017' }] }));
  assert.equal(partial.cartons, null);
});

test('rejects empty transcriptions', async () => {
  assert.match((await fieldAudio(client('field-audio'))).transcript, /Tor drei/);
  await assert.rejects(() => fieldAudio(async () => ({ text: ' ' })), /TRANSCRIPT_EMPTY/);
});

test('cites a source and abstains when no vector is close enough', async () => {
  assert.equal((await knowledgeSearch(client('knowledge-search'))).match.section, '4.2');
  const noMatch = { data: [[1, 0], [0, 1], [-1, -1]].map((embedding, index) => ({ index, embedding })) };
  assert.equal((await knowledgeSearch(async () => noMatch)).match, null);
});

test('the tool reads only the authorised demo order', async () => {
  assert.equal((await orderTool(client('order-tool'))).access, 'read_only');
  const changed = structuredClone(orderCall);
  changed.choices[0].message.tool_calls[0].function.arguments = '{"orderId":"SO-19"}';
  await assert.rejects(() => orderTool(async () => changed), /ORDER_OUTSIDE_SCOPE/);
});

test('batch receipt keeps IDs and reconciliation detects missing, failed and duplicated rows', async () => {
  const receipt = await queueBatch(async (path, body) => {
    assert.equal(path, '/v1/batch/jobs');
    assert.deepEqual(body.requests.map(({ custom_id }) => custom_id), ['D-17', 'B-05', 'T-09']);
    return { id: 'demo-receipt', status: 'QUEUED' };
  });
  assert.equal(receipt.status, 'QUEUED');
  assert.deepEqual(reconcileBatch(batchRows).map(({ status }) => status), ['classified', 'missing', 'failed']);
  assert.throws(() => reconcileBatch([...batchRows, batchRows[0]]), /DUPLICATE_BATCH_ID/);
});

test('the agent ends in review and skips lookup for other categories', async () => {
  assert.deepEqual((await supportAgent(client('support-agent'))).sent, false);
  const adapter = fixtureMistral([['/v1/chat/completions', completion({ ticketId: 'D-17', route: 'billing', nextStep: 'Review.' })]]);
  const manual = await supportAgent(adapter);
  assert.deepEqual(manual, { route: 'billing', state: 'needs_review', draft: null, sent: false });
});

test('approval survives reopening and duplicate decisions do not create new events', async () => {
  const result = await approvalWorkflow();
  assert.equal(result.start, 'pending');
  assert.equal(result.sameRequestAfterRestart, true);
  assert.equal(result.end, 'approved');
  assert.equal(result.duplicateDecisionIgnored, true);
  assert.deepEqual(result.history, ['submitted', 'approved']);
});

test('a provider 402 reports access without retrying or disclosing the response', async () => {
  let calls = 0;
  const call = liveMistral('sample-token', async (url, init) => {
    assert.equal(url, 'https://api.mistral.ai/v1/chat/completions');
    assert.equal(init.redirect, 'error');
    calls += 1;
    return new Response('body intentionally hidden', { status: 402 });
  });
  await assert.rejects(() => ticketTriage(call), /HTTP 402.*API entitlement/);
  assert.equal(calls, 1);
});

import assert from 'node:assert/strict';
import { fixtureMistral } from './adapter.mjs';
import { approvalWorkflow } from './approval.mjs';
import {
  deliveryNoteOcr, fieldAudio, knowledgeSearch, orderTool, queueBatch, reconcileBatch, supportAgent, ticketTriage,
} from './flows.mjs';
import { batchRows, completion, deliveryTicket, fieldMemo, orderCall, sampleReplies } from './samples.mjs';

async function observe(flow, replies) {
  const requests = [];
  const reply = fixtureMistral(replies);
  const result = await flow(async (path, body) => {
    requests.push({ path, body });
    return reply(path);
  });
  return { requests, result };
}

async function rejection(flow, message) {
  let observed;
  await assert.rejects(flow, (error) => {
    observed = error.message;
    return error.message === message;
  });
  return observed;
}

const view = (title, data) => ({ title, data });

async function triage() {
  const { requests, result } = await observe(ticketTriage, sampleReplies['ticket-triage']);
  const { messages, response_format: format } = requests[0].body;
  const unexpectedId = { ticketId: 'D-18', route: 'delivery', nextStep: 'Check the note.' };
  const unexpectedCategory = { ticketId: 'D-17', route: 'other', nextStep: 'Check the note.' };
  const reject = (payload) => rejection(() => ticketTriage(async () => completion(payload)), 'TRIAGE_NEEDS_REVIEW');
  assert.equal(result.route, 'delivery');
  return [
    view('Incoming support ticket', JSON.parse(messages[1].content)),
    view('Fields required in the model reply', {
      format: format.type, fields: format.json_schema.schema.required, categories: format.json_schema.schema.properties.route.enum,
    }),
    view('D-17 routed to delivery review', result),
    view('Reply for a different ticket rejected', { expected: result.ticketId, returned: unexpectedId.ticketId, error: await reject(unexpectedId) }),
    view('An unknown category also stops routing', { returned: unexpectedCategory.route, error: await reject(unexpectedCategory) }),
  ];
}

async function deliveryNote() {
  const { requests, result } = await observe(deliveryNoteOcr, sampleReplies['delivery-note-ocr']);
  const partialPage = { pages: [{ index: 0, markdown: 'Lieferschein: LS-017' }] };
  const incomplete = await deliveryNoteOcr(async () => partialPage);
  const empty = await rejection(() => deliveryNoteOcr(async () => ({ pages: [] })), 'OCR_PAGE_EMPTY');
  assert.deepEqual(result, { page: 1, deliveryNote: 'LS-017', cartons: 5, reviewRequired: true });
  assert.equal(incomplete.cartons, null);
  return [
    view('The PDF sent to the OCR adapter', {
      operation: requests[0].path, sample: 'delivery-note.pdf',
      mimeType: requests[0].body.document.document_url.split(';')[0].slice(5),
      returnEmbeddedImages: requests[0].body.include_image_base64,
    }),
    view('OCR page provided to the local parser', sampleReplies['delivery-note-ocr'][0][1].pages[0]),
    view('Fields returned for receiving inspection', result),
    view('Missing quantity stays empty', { text: partialPage.pages[0].markdown, ...incomplete }),
    view('An empty OCR response stops parsing', { pagesReturned: 0, error: empty }),
  ];
}

async function audio() {
  const { requests, result } = await observe(fieldAudio, sampleReplies['field-audio']);
  const { path, body } = requests[0];
  const file = body.get('file');
  const padded = await fieldAudio(async () => ({ text: '  ' + fieldMemo + '\n' }));
  const error = await rejection(() => fieldAudio(async () => ({ text: ' ' })), 'TRANSCRIPT_EMPTY');
  assert.equal(result.transcript, fieldMemo);
  assert.deepEqual(padded, result);
  return [
    view('Audio file prepared for transcription', { sample: file.name, type: file.type, bytes: file.size }),
    view('Transcription request with language hint', { operation: path, model: body.get('model'), language: body.get('language') }),
    view('Transcript ready for dispatch review', result),
    view('Leading and trailing spaces removed', { unchangedWords: padded.transcript === result.transcript, reviewRequired: padded.reviewRequired }),
    view('Whitespace-only text rejected', { receivedCharacters: 1, usableCharacters: 0, error }),
  ];
}

async function search() {
  const { requests, result } = await observe(knowledgeSearch, sampleReplies['knowledge-search']);
  const vectors = [[1, 0], [0, 1], [-1, -1]].map((embedding, index) => ({ index, embedding }));
  const absent = await knowledgeSearch(async () => ({ data: vectors }));
  const malformed = structuredClone(sampleReplies['knowledge-search'][0][1]);
  malformed.data[0].embedding = [1];
  const invalid = await rejection(() => knowledgeSearch(async () => malformed), 'EMBEDDING_SHAPE_INVALID');
  assert.equal(result.match.section, '4.2');
  assert.equal(absent.match, null);
  return [
    view('Question and searchable handbook passages', { question: result.question, passages: requests[0].body.input.slice(0, -1) }),
    view('Prepared input vectors in order', { request: requests[0].path, vectors: sampleReplies['knowledge-search'][0][1].data.map(({ embedding }) => embedding) }),
    view('Answer linked to the source paragraph', result.match),
    view('No citation below the similarity threshold', absent),
    view('Incompatible vector dimensions rejected', { passageDimensions: malformed.data[0].embedding.length, queryDimensions: 2, error: invalid }),
  ];
}

async function order() {
  const { requests, result } = await observe(orderTool, sampleReplies['order-tool']);
  const changed = structuredClone(orderCall);
  changed.choices[0].message.tool_calls[0].function.arguments = '{"orderId":"SO-19"}';
  const unexpectedTool = structuredClone(orderCall);
  unexpectedTool.choices[0].message.tool_calls[0].function.name = 'update_order';
  const outside = await rejection(() => orderTool(async () => changed), 'ORDER_OUTSIDE_SCOPE');
  const disallowed = await rejection(() => orderTool(async () => unexpectedTool), 'TOOL_NOT_ALLOWED');
  assert.equal(result.access, 'read_only');
  assert.equal(result.order.id, 'SO-18');
  return [
    view('One order authorised for the lookup', JSON.parse(requests[0].body.messages[1].content)),
    view('The read tool and its validated argument', { tool: result.tool, access: result.access, argument: result.order.id }),
    view('Packing status for SO-18', result.order),
    view('A different order ID is rejected', { authorisation: result.order.id, attempted: 'SO-19', error: outside }),
    view('A write tool is rejected before use', { attempted: 'update_order', error: disallowed }),
  ];
}

async function batch() {
  const queued = await observe(queueBatch, [['/v1/batch/jobs', { id: 'demo-receipt', status: 'QUEUED' }]]);
  const reconciliation = reconcileBatch(batchRows);
  const duplicate = [...batchRows, batchRows[0]];
  const unknown = [...batchRows, { custom_id: 'UNKNOWN-01' }];
  const captureError = (rows, code) => rejection(async () => reconcileBatch(rows), code);
  assert.deepEqual(reconciliation.map(({ status }) => status), ['classified', 'missing', 'failed']);
  return [
    view('Three ticket IDs submitted in one request', { endpoint: queued.requests[0].path, ids: queued.requests[0].body.requests.map(({ custom_id }) => custom_id) }),
    view('Queue receipt returned by the sample adapter', queued.result),
    view('Returned, missing and failed results', reconciliation),
    view('Duplicate result row stops reconciliation', { repeated: duplicate.at(-1).custom_id, error: await captureError(duplicate, 'DUPLICATE_BATCH_ID') }),
    view('Unexpected ticket ID cannot attach to a case', { returned: unknown.at(-1).custom_id, error: await captureError(unknown, 'BATCH_ID_UNKNOWN') }),
  ];
}

async function support() {
  const { requests, result } = await observe(supportAgent, sampleReplies['support-agent']);
  const billing = await observe(supportAgent, [
    ['/v1/chat/completions', completion({ ticketId: deliveryTicket.id, route: 'billing', nextStep: 'Review.' })],
  ]);
  const { context } = JSON.parse(requests[2].body.messages[1].content);
  assert.equal(result.sent, false);
  assert.equal(billing.requests.length, 1);
  assert.equal(billing.result.draft, null);
  return [
    view('Delivery enquiry supplied to the agent', JSON.parse(requests[0].body.messages[1].content)),
    view('Delivery route asks for one read tool', { route: result.route, tool: requests[1].body.tools[0].function.name, authorised: JSON.parse(requests[1].body.messages[1].content).authorisedOrder }),
    view('Order facts provided to the draft', context),
    view('Draft stays in human review', { orderId: result.orderId, draft: result.draft, state: result.state, sent: result.sent }),
    view('Billing skips lookup and drafting', { ...billing.result, adapterCalls: billing.requests.length }),
  ];
}

async function approval() {
  const result = await approvalWorkflow();
  assert.equal(result.start, 'pending');
  assert.equal(result.sameRequestAfterRestart, true);
  assert.equal(result.end, 'approved');
  assert.equal(result.duplicateDecisionIgnored, true);
  assert.deepEqual(result.history, ['submitted', 'approved']);
  return [
    view('One pending request written to SQLite', { key: result.key, status: result.start }),
    view('Same request after reopening the database', { key: result.key, sameRequestAfterRestart: result.sameRequestAfterRestart }),
    view('Decision saved on the existing request', { before: result.start, after: result.end }),
    view('Repeated approval ignored', { duplicateDecisionIgnored: result.duplicateDecisionIgnored }),
    view('Event history read back from SQLite', { history: result.history, events: result.history.length }),
  ];
}

const reports = {
  'ticket-triage': await triage(),
  'delivery-note-ocr': await deliveryNote(),
  'field-audio': await audio(),
  'knowledge-search': await search(),
  'order-tool': await order(),
  'batch-review': await batch(),
  'support-agent': await support(),
  'approval-workflow': await approval(),
};

console.log(JSON.stringify(reports, null, 2));

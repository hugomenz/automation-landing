import { readFile } from 'node:fs/promises';
import { fixtureMistral, liveMistral } from './adapter.mjs';
import { approvalWorkflow } from './approval.mjs';
import {
  deliveryNoteOcr, fieldAudio, knowledgeSearch, orderTool, queueBatch, reconcileBatch, supportAgent, ticketTriage,
} from './flows.mjs';
import { batchRows, sampleReplies } from './samples.mjs';

const apiFlows = {
  'ticket-triage': ticketTriage,
  'delivery-note-ocr': deliveryNoteOcr,
  'field-audio': fieldAudio,
  'knowledge-search': knowledgeSearch,
  'order-tool': orderTool,
  'batch-review': queueBatch,
  'support-agent': supportAgent,
};
const scenarios = [...Object.keys(apiFlows), 'approval-workflow'];
const [action = 'all', argument, ...extra] = process.argv.slice(2);

async function local(id) {
  if (id === 'approval-workflow') {
    return { status: 'Built and testable', result: await approvalWorkflow() };
  }
  const result = id === 'batch-review'
    ? reconcileBatch(batchRows)
    : await apiFlows[id](fixtureMistral(sampleReplies[id]));
  return { status: 'Mocked adapter', result };
}

async function main() {
  if (!extra.length && action === '--live' && Object.hasOwn(apiFlows, argument)) {
    return { mode: 'Mistral API', result: await apiFlows[argument](liveMistral(process.env.MISTRAL_API_KEY)) };
  }
  if (!extra.length && action === '--read-batch' && /^[a-zA-Z0-9-]{8,100}$/.test(argument ?? '')) {
    const call = liveMistral(process.env.MISTRAL_API_KEY);
    const { id, status, output_file: outputFile, error_file: errorFile } = await call(`/v1/batch/jobs/${argument}`);
    return { id, status, outputFile, errorFile };
  }
  if (!extra.length && action === '--reconcile-batch' && argument) {
    const raw = await readFile(argument, 'utf8');
    const rows = raw.split(/\r?\n/).filter((line) => line.trim()).map((line) => JSON.parse(line));
    return reconcileBatch(rows);
  }
  if (!argument && (action === 'all' || scenarios.includes(action))) {
    const ids = action === 'all' ? scenarios : [action];
    return Object.fromEntries(await Promise.all(ids.map(async (id) => [id, await local(id)])));
  }
  throw new Error(`Choose all, ${scenarios.join(', ')}, --live <api scenario>, --read-batch <job id>, or --reconcile-batch <jsonl>.`);
}

try {
  console.log(JSON.stringify(await main(), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

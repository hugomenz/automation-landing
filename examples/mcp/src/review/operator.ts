import { resolve } from 'node:path';
import { ToolError } from '../tool-result.js';
import { decisionSchema, ReviewStore } from './store.js';

const [path, command, requestId, decision, reviewer, reason, ...extra] = process.argv.slice(2);
const usage = [
  'node dist/review/operator.js <database> pending',
  'node dist/review/operator.js <database> decide <request-id> <approve|reject> "<reviewer>" "<reason>"',
].join('\n');

try {
  if (!path || extra.length || (command !== 'pending' && command !== 'decide')) {
    throw new Error(usage);
  }

  const choice = command === 'decide'
    ? decisionSchema.parse({ requestId, decision, reviewer, reason })
    : null;
  if (command === 'pending' && requestId !== undefined) throw new Error(usage);

  const store = new ReviewStore(resolve(path));
  try {
    const result = choice ? store.decide(choice) : store.listPending();
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  } finally {
    store.close();
  }
} catch (error) {
  if (error instanceof ToolError) console.error(`${error.code}: ${error.message}`);
  else console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}

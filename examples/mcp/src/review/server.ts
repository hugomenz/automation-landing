import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { resolve } from 'node:path';
import { z } from 'zod';
import { asToolResult } from '../tool-result.js';
import { proposalSchema, requestIdSchema, reviewSchema, ReviewStore, submitResultSchema } from './store.js';

const path = process.argv[2];
if (!path) throw new Error('Provide the path to the local review database.');

const store = new ReviewStore(resolve(path));
const server = new McpServer(
  { name: 'menz-action-review', version: '0.1.0' },
  { instructions: 'Submit a proposed action and retrieve its review state. Reviewers record decisions separately. This server only stores the request and its review history.' },
);

server.registerTool('request_action_review', {
  description: 'Save a proposed action for a person to review. Retry with the same key and content to receive the same request ID.',
  inputSchema: proposalSchema,
  outputSchema: submitResultSchema,
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
}, async (input) => asToolResult(() => store.submit(input)));

server.registerTool('get_action_review', {
  description: 'Read one request and its review history by the ID returned upon submission.',
  inputSchema: z.strictObject({ requestId: requestIdSchema }),
  outputSchema: reviewSchema,
  annotations: { readOnlyHint: true, openWorldHint: false },
}, async ({ requestId }) => asToolResult(() => store.get(requestId)));

serveStdio(() => server);

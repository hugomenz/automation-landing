import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { asToolResult } from '../tool-result.js';
import { inputSchema, reconcile, reportSchema } from './reconcile.js';

const server = new McpServer(
  { name: 'menz-csv-reconcile', version: '0.1.0' },
  { instructions: 'Pass CSV text. Choose the shared key and the columns to compare. Review duplicate keys before using the report to change data.' },
);

server.registerTool('compare_csv', {
  description: 'Compare two CSV exports by exact key and selected column values. Report changed, missing and duplicate keys without modifying either export.',
  inputSchema,
  outputSchema: reportSchema,
  annotations: { readOnlyHint: true, openWorldHint: false },
}, async (input) => asToolResult(() => reconcile(input)));

serveStdio(() => server);

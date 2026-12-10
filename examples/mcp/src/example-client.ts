import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

type Project = 'runbooks' | 'csv' | 'review';
const run = promisify(execFile);

export async function connectTo(project: Project, args: string[] = [], legacy = false): Promise<Client> {
  const script = fileURLToPath(new URL(`./${project}/server.js`, import.meta.url));
  const transport = new StdioClientTransport({ command: process.execPath, args: [script, ...args] });
  const client = new Client(
    { name: 'menz-example-client', version: '0.1.0' },
    { versionNegotiation: { mode: legacy ? 'legacy' : { pin: '2026-07-28' } } },
  );

  try {
    await client.connect(transport, { timeout: 5000 });
    return client;
  } catch (error) {
    await transport.close();
    throw error;
  }
}

export async function fixtureCsv() {
  const [leftCsv, rightCsv] = await Promise.all(['warehouse.csv', 'inventory.csv'].map((name) =>
    readFile(new URL(`../fixtures/csv/${name}`, import.meta.url), 'utf8'),
  ));
  return { leftCsv, rightCsv, keyColumn: 'sku', compareColumns: ['quantity', 'location'] };
}

export async function runOperator(database: string, ...args: string[]) {
  const path = fileURLToPath(new URL('./review/operator.js', import.meta.url));
  const { stdout } = await run(process.execPath, [path, database, ...args], { timeout: 8000 });
  return JSON.parse(stdout) as unknown;
}

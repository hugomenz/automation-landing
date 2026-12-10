import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { z } from 'zod';
import { ToolError } from '../tool-result.js';

const textField = (length: number) => z.string().trim().min(1).max(length);
export const requestIdSchema = z.uuid();
export const proposalSchema = z.strictObject({
  idempotencyKey: z.string().min(1).max(80).regex(/^[A-Za-z0-9._:-]+$/),
  title: textField(120),
  proposedAction: textField(2000),
});
export const decisionSchema = z.strictObject({
  requestId: requestIdSchema,
  decision: z.enum(['approve', 'reject']),
  reviewer: textField(80),
  reason: textField(500),
});

const requestSchema = proposalSchema.extend({
  requestId: requestIdSchema,
  status: z.enum(['pending', 'approved', 'rejected']),
  createdAt: z.iso.datetime(),
});
const eventSchema = z.object({
  event: z.enum(['submitted', 'approved', 'rejected']),
  actor: z.string(),
  at: z.iso.datetime(),
  reason: z.string().nullable(),
});
export const reviewSchema = requestSchema.extend({ history: z.array(eventSchema) });
export const submitResultSchema = z.object({ reused: z.boolean(), review: reviewSchema });
type Review = z.infer<typeof reviewSchema>;

const selectRequest = `
  SELECT id AS requestId, idem_key AS idempotencyKey, title, action AS proposedAction,
         status, created_at AS createdAt
  FROM requests
`;

export class ReviewStore {
  private readonly db: DatabaseSync;

  constructor(path: string) {
    this.db = new DatabaseSync(path, { timeout: 3000, enableForeignKeyConstraints: true });
    try {
      this.db.exec(`
        CREATE TABLE IF NOT EXISTS requests (
          id TEXT PRIMARY KEY NOT NULL,
          idem_key TEXT NOT NULL UNIQUE,
          title TEXT NOT NULL,
          action TEXT NOT NULL,
          status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')),
          created_at TEXT NOT NULL
        ) STRICT;
        CREATE TABLE IF NOT EXISTS events (
          id INTEGER PRIMARY KEY,
          request_id TEXT NOT NULL REFERENCES requests(id),
          event TEXT NOT NULL CHECK (event IN ('submitted', 'approved', 'rejected')),
          actor TEXT NOT NULL,
          reason TEXT,
          recorded_at TEXT NOT NULL,
          UNIQUE (request_id, event)
        ) STRICT;
        CREATE INDEX IF NOT EXISTS pending_requests ON requests(status, created_at, id);
      `);
    } catch (error) {
      this.db.close();
      throw error;
    }
  }

  close() {
    this.db.close();
  }

  submit(input: z.infer<typeof proposalSchema>) {
    return this.transaction('BEGIN IMMEDIATE', () => {
      const row = this.db.prepare(`${selectRequest} WHERE idem_key = ?`).get(input.idempotencyKey);
      if (row) {
        const previous = requestSchema.parse(row);
        if (previous.title !== input.title || previous.proposedAction !== input.proposedAction) {
          throw new ToolError('REQUEST_CONFLICT', 'This key already refers to a different proposal. Use its original content or choose a new key.');
        }
        return { reused: true, review: this.readReview(previous.requestId) };
      }

      const requestId = randomUUID();
      const now = new Date().toISOString();
      this.db.prepare(`
        INSERT INTO requests (id, idem_key, title, action, status, created_at)
        VALUES (?, ?, ?, ?, 'pending', ?)
      `).run(requestId, input.idempotencyKey, input.title, input.proposedAction, now);
      this.addEvent(requestId, 'submitted', 'mcp-client', null, now);
      return { reused: false, review: this.readReview(requestId) };
    });
  }

  get(requestId: string): Review {
    return this.transaction('BEGIN', () => this.readReview(requestId));
  }

  listPending() {
    const sql = `${selectRequest} WHERE status = 'pending' ORDER BY created_at, id LIMIT 26`;
    const rows = this.db.prepare(sql).all().map((row) => requestSchema.parse(row));
    return { pending: rows.slice(0, 25), more: rows.length > 25 };
  }

  decide(input: z.infer<typeof decisionSchema>): z.infer<typeof submitResultSchema> {
    return this.transaction('BEGIN IMMEDIATE', () => {
      const review = this.readReview(input.requestId);
      const event = input.decision === 'approve' ? 'approved' : 'rejected';
      if (review.status !== 'pending') {
        const last = review.history.at(-1);
        if (review.status === event && last?.actor === input.reviewer && last.reason === input.reason) {
          return { reused: true, review };
        }
        throw new ToolError('ALREADY_DECIDED', 'This review already has a decision. Create a new request to review a changed proposal.');
      }

      this.db.prepare('UPDATE requests SET status = ? WHERE id = ?').run(event, review.requestId);
      this.addEvent(review.requestId, event, input.reviewer, input.reason, new Date().toISOString());
      return { reused: false, review: this.readReview(review.requestId) };
    });
  }

  private readReview(requestId: string): Review {
    const row = this.db.prepare(`${selectRequest} WHERE id = ?`).get(requestId);
    if (!row) throw new ToolError('REQUEST_NOT_FOUND', 'No request has this ID. Check the ID returned by request_action_review.');
    const events = this.db.prepare(`
      SELECT event, actor, reason, recorded_at AS at
      FROM events WHERE request_id = ? ORDER BY id
    `).all(requestId);
    return reviewSchema.parse({ ...row, history: events });
  }

  private addEvent(
    id: string, event: 'submitted' | 'approved' | 'rejected', actor: string, reason: string | null, at: string,
  ) {
    this.db.prepare(`
      INSERT INTO events (request_id, event, actor, reason, recorded_at) VALUES (?, ?, ?, ?, ?)
    `).run(id, event, actor, reason, at);
  }

  private transaction<T>(begin: 'BEGIN' | 'BEGIN IMMEDIATE', action: () => T): T {
    this.db.exec(begin);
    try {
      const result = action();
      this.db.exec('COMMIT');
      return result;
    } catch (error) {
      if (this.db.isTransaction) this.db.exec('ROLLBACK');
      throw error;
    }
  }
}

import { mkdtemp, rm, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export async function approvalWorkflow() {
  const { ReviewStore } = await import('../mcp/dist/review/store.js');
  const directory = await mkdtemp(join(tmpdir(), 'menz-mistral-review-'));
  const path = join(directory, 'review.sqlite');
  const proposal = {
    idempotencyKey: 'D-17:delivery-review:v1',
    title: 'Review a partial delivery',
    proposedAction: 'Check the sample delivery note LS-017 for order SO-18.',
  };
  let store;
  try {
    store = new ReviewStore(path);
    const submitted = store.submit(proposal);
    // Close the connection so the retry has to recover the persisted review.
    store.close();
    store = undefined;
    store = new ReviewStore(path);
    const replay = store.submit(proposal);
    const decision = {
      requestId: submitted.review.requestId,
      reviewer: 'Demo Reviewer',
      decision: 'approve',
      reason: 'Confirmed against the synthetic delivery note.',
    };
    const reviewed = store.decide(decision);
    const repeatedDecision = store.decide(decision);
    return {
      key: proposal.idempotencyKey,
      start: submitted.review.status,
      sameRequestAfterRestart: submitted.review.requestId === replay.review.requestId && replay.reused,
      end: reviewed.review.status,
      duplicateDecisionIgnored: repeatedDecision.reused,
      history: store.get(decision.requestId).history.map(({ event }) => event),
    };
  } finally {
    store?.close();
    await rm(path, { force: true });
    await rmdir(directory);
  }
}

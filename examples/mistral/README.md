# Mistral workflow examples

Eight synthetic runs for the [Hugo Martin site](https://www.hugomenz.de/). Node 22.19 or later is required. The default runs use local fixture responses and an isolated SQLite review ledger. No account or API key is needed.

```sh
npm --prefix examples/mcp ci --ignore-scripts
npm --prefix examples/mcp run build
node --test examples/mistral/lab.test.mjs
node examples/mistral/lab.mjs all
node examples/mistral/proof-captures.mjs
```

The last command prints the observations shown in the portfolio's English local-run captures. It runs the same workflow functions with sample responses and inspects the actual outputs, rejected inputs and the SQLite approval history.

| Level | Scenario | Input and output |
|---|---|---|
| Basic | `ticket-triage` | D-17 goes to delivery review. An invalid ID cannot pass. |
| Basic | `delivery-note-ocr` | Synthetic PDF → note number and carton count. Missing fields stay empty. |
| Basic | `field-audio` | Synthetic German WAV → text. Empty transcription is reported. |
| Intermediate | `knowledge-search` | Handbook query → a matching passage and source section, or no match. |
| Intermediate | `order-tool` | The model requests the read-only local order tool. Code validates the requested ID. |
| Intermediate | `batch-review` | Join results by ticket ID. Distinguish classified, failed and missing rows. |
| Advanced | `support-agent` | Triage → authorised order lookup → draft for a human. Other categories are routed to review. |
| Advanced | `approval-workflow` | Submit → close and reopen SQLite → repeat → approve once → read history. |

The SQLite example uses the repository’s existing Action Review store. It verifies persistence in the local harness. The Studio example uses a separate workflow implementation with signals.

## Optional Mistral API test

Use a workspace with confirmed API access and an approved test budget. Set `MISTRAL_API_KEY` in the shell or through your team's secret manager. The explicit live mode transmits only bundled synthetic inputs. Run one of the first seven scenario IDs.

```sh
node examples/mistral/lab.mjs --live ticket-triage
```

Set `MENZ_MISTRAL_TEXT_MODEL` or `MENZ_MISTRAL_AUDIO_MODEL` if the defaults are unavailable in your workspace. On HTTP 402, check entitlements and credits. After a timeout, check the remote execution history before retrying a request that creates a batch.

Live `batch-review` submits a three-record job and prints the receipt. Keep the job ID and use `--read-batch <job-id>` to check its status and file IDs. Download the output and error JSONL from Studio. Combine their rows in a local file and run `--reconcile-batch <path>` to compare them with the original IDs.

## Mistral Studio project examples

The code in `studio/workflows.py` is written for Workflows SDK v4. In an authorised test workspace, use the official CLI workflow scaffold and copy that module into `apps/worker/src/worker/workflows/`. Use the scaffold's worker entry point and the Studio quickstart to start an execution. The intended input for intake and approval is `{"note_id":"LS-017","cartons_received":5,"cartons_expected":8}`. The batch accepts a list of 1–5 distinct notes. For approval, send `review_delivery` with `{"decision":{"outcome":"approve","reviewer":"Demo Reviewer"}}` before the ten-minute timeout. Restrict permission to submit this signal to the reviewer in the test workspace. The workflow ends at the recorded decision.

The Python agent in `studio/agent.py` fits the Agents SDK scaffold as `main.py`. It can read one synthetic order. Use the official SDK 1.2 quickstart in a permitted workspace. Managed execution and its traces require platform access. These Python examples are source templates and their cloud executions are pending.

- [Structured output](https://docs.mistral.ai/inference/conversations/structured-output)
- [Document AI OCR](https://docs.mistral.ai/studio/document-processing/basic-ocr)
- [Voxtral file transcription](https://docs.mistral.ai/studio/audio/speech-to-text/transcribe-files)
- [Search](https://docs.mistral.ai/studio/search)
- [Studio connectors](https://docs.mistral.ai/studio/connectors)
- [Batch API](https://docs.mistral.ai/inference/batch-processing)
- [Managed Agents quickstart](https://docs.mistral.ai/studio/agents/getting-started/quickstart)
- [Workflow quickstart](https://docs.mistral.ai/studio/workflows/quickstarts)
- [Signals and waiting for review](https://docs.mistral.ai/studio/workflows/building-workflows/waiting-for-conditions)

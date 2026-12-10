# Three local MCP servers

**Built and testable** with synthetic inputs. Each project runs as a separate Node.js process over MCP stdio. The demo launches the real servers through the official TypeScript client and shows selected fields from the replies. A Node.js installation is enough to run the projects after installing the locked npm dependencies.

## Quickstart

From this directory, with Node.js 22.19 or later:

```sh
npm ci --ignore-scripts
npm test
npm run demo --silent
```

Add `-- runbooks`, `-- csv` or `-- review` to the demo command to run one project. The command compiles the TypeScript and creates a temporary database for the approval example.

For a local MCP client, choose stdio and build with `npm run build`. Use the absolute path to the `node` executable, or `node` if it is on the client's PATH. Pass the server script as the first argument. The client starts the process and connects over its input and output pipes.

| Project | Server arguments | Start with |
|---|---|---|
| Runbook Search | Absolute path to `dist/runbooks/server.js`, then an optional absolute Markdown folder | `search_runbooks` with `{"query":"damaged parcel"}` |
| CSV Reconcile | Absolute path to `dist/csv/server.js` | `compare_csv` with two CSV strings, a key and the comparison columns |
| Action Review | Absolute path to `dist/review/server.js`, then the absolute path to a local SQLite file | `request_action_review` with a stable task key and proposed action |

The bundled client uses MCP 2026-07-28. Tests also connect with the SDK's legacy handshake and verify a resource read and a CSV call. Use a configured local client to evaluate compatibility with a specific host.

## Runbook Search

A support teammate wants the exact instructions for a damaged parcel and the source to check before replying.

**Try it.** `npm run demo --silent -- runbooks`. The call returns lines 4–6 of `runbook:///returns.md`. The demo reads that resource and checks that the quote matches those lines. A query for an unknown topic returns an empty list.

**Contract.** `search_runbooks` matches case- and accent-insensitive words. It ranks the best matching line in each document, with a line of context on either side. Each result includes a URI, inclusive 1-based line range and a quote capped at 1,000 characters, with truncation marked. Use MCP `resources/list` and `resources/read` for the actual Markdown.

**Data boundary.** Choose a trusted folder whose contents the client may read. The server snapshots up to 100 top-level regular `.md` files, each up to 64 KiB of UTF-8. Symbolic links are skipped. The default folder contains the bundled sample runbooks. Restart to pick up edits. Tool calls use the snapshot. Treat document text as reference data.

[Server source](src/runbooks/server.ts) · [Sample runbooks](fixtures/runbooks)

## CSV Reconcile

An operations teammate compares inventory exports from two systems and wants discrepancies by SKU before changing either system.

**Try it.** `npm run demo --silent -- csv`. SKU `001` changes from `12` to `10`. SKU `003` is duplicated. The report also shows one key present only on each side.

**Contract.** Send `leftCsv` and `rightCsv` as UTF-8 text, `keyColumn: "sku"` and `compareColumns: ["quantity", "location"]`. The delimiter defaults to a comma. Pass `";"` for semicolon-separated files. Headers, keys and compared values use exact text, including leading zeroes. A valid header requires distinct, non-empty names. Duplicate keys are counted once in their own category and excluded from changed, missing and unchanged counts. Record numbers start at 2 for the first data record and count parsed records.

**Data boundary and recovery.** The server compares up to 1,000 data records and 80 KiB per input. The report counts every key, with a capped list of details in key order. Field previews are capped at 120 characters, with truncation marked. Malformed input returns an error. Correct the quoting, delimiter or headers and repeat the call. The tool operates on the text supplied by the client and returns a read-only comparison.

[Server source](src/csv/server.ts) · [Sample CSV exports](fixtures/csv)

## Action Review

An agent proposes a change or notification. A person reviews the proposal and records the decision.

**Try it.** `npm run demo --silent -- review`. The first submission returns `pending`. The same key and payload return the original request ID. The demo invokes the operator command for a synthetic approval, then reads the decision and history over MCP.

**Contract.** Submit `idempotencyKey`, `title` and `proposedAction` with `request_action_review`. Retrieve `requestId` and pass it to `get_action_review`. Reusing the key with different content returns `REQUEST_CONFLICT`. Keep the original request for retries and use a new key for a new proposal.

**Operator command.** The database's parent directory must exist. Use the same database path in the client and the operator command. Replace the ID with the one returned by the tool.

```sh
node dist/review/operator.js ./reviews.sqlite pending
node dist/review/operator.js ./reviews.sqlite decide REQUEST_ID approve "Demo Reviewer" "The sample wording is ready for review."
```

Use `reject` to record a rejection. The pending command lists the oldest 25 pending requests and reports if more are waiting. Creation and decisions commit together with their history. Retrying an identical completed decision returns the existing result. A conflicting decision is rejected.

**Data boundary.** The MCP interface can submit and read, and the separate command records decisions. The scope ends at reviewing and recording a proposal. This split assumes the operator controls database and shell access. A host that gives the agent unrestricted shell or database access also gives it access to the operator command. Use distinct permissions for stronger isolation. Review labels are operator input, and database owners can change the file. The Node 22 runtime labels its SQLite API experimental.

[Server source](src/review/server.ts) · [Operator command](src/review/operator.ts)

## Protocol and dependencies

The servers use `@modelcontextprotocol/server` 2.5.0 and Zod contracts. The bundled client uses `@modelcontextprotocol/client` at the same version. The CSV parser is `csv-parse`, and the approval store uses Node's built-in SQLite. The package lock records versions and integrity hashes.

[Model Context Protocol](https://modelcontextprotocol.io/specification/2026-07-28) · [TypeScript SDK 2.5.0](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.5.0)

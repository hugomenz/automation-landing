// Run with Node. The stores below are local stand-ins for Microsoft 365.
function formIntake() {
  const forms = new Map([
    [1, { title: 'Replace sample printer label', details: 'One label for a fictional reception desk.' }],
    [2, { title: 'Replace a sign', details: ' ' }],
  ]);
  const requests = new Map();
  const lookups = [1, 2, 1];
  const decisions = lookups.map((id) => {
    const response = forms.get(id);
    if (!response?.title.trim() || !response.details.trim()) return 'Missing required information';
    const key = 'FORM-PORTFOLIO-' + id;
    if (requests.has(key)) return 'Duplicate suppressed';
    requests.set(key, { ...response, status: 'Open' });
    return 'Record created';
  });
  return { lookups, decisions, requests: Object.fromEntries(requests) };
}

function attachments() {
  const drafts = [
    { id: 'MAIL-601', name: 'visitor-guide.txt', type: 'text/plain', body: 'Check in at reception.' },
    { id: 'MAIL-602', name: 'visitor-inventory.csv', type: 'text/csv', body: 'item,count\nBadge,3' },
  ];
  const files = new Map();
  const register = new Map();
  let fileWrites = 0;
  function fileDraft({ id, name, type, body }, log) {
    const accepted = name.endsWith('.txt') && type === 'text/plain' && body.length > 0;
    if (accepted && !files.has(name)) {
      files.set(name, body);
      fileWrites++;
    }
    return log(id, { status: accepted ? 'Saved' : 'Review', destination: accepted ? name : '' });
  }
  // Interrupt after the file write and before inserting the first register row.
  const logged = fileDraft(drafts[0], () => false);
  const beforeRetry = { files: files.size, rows: register.size };
  if (!logged) {
    for (const draft of drafts) fileDraft(draft, (id, row) => register.set(id, row));
  }
  return { beforeRetry, fileWrites, files: [...files.keys()], register: Object.fromEntries(register) };
}

function documents() {
  const base = { Date: '2026-12-10', Supplier: 'Sample Paper' };
  const files = new Map([
    ['DOC-301', JSON.stringify({ ...base, Reference: 'DOC-301', Description: 'Desk labels' })],
    ['DOC-302', JSON.stringify({ ...base, Reference: 'DOC-302' })],
    ['DOC-303', '{"Reference":'],
  ]);
  function validate(text) {
    let doc;
    try {
      doc = JSON.parse(text);
    } catch {
      return 'Review — malformed JSON';
    }
    const missing = ['Reference', 'Date', 'Supplier', 'Description'].find((name) => !doc[name]?.trim());
    if (missing) return 'Review — missing ' + missing;
    return Number.isNaN(Date.parse(doc.Date)) ? 'Review — invalid date' : 'Valid';
  }
  const register = new Map([['DOC-303', validate(files.get('DOC-303'))]]);
  const rowsBefore = register.size;
  for (const [id, text] of files) {
    if (!register.has(id)) register.set(id, validate(text));
  }
  return { rowsBefore, rowsAfter: register.size, records: Object.fromEntries(register) };
}

function reconcile() {
  function count(rows) {
    const counts = new Map();
    for (const row of rows) {
      const id = row.trim().toUpperCase();
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    return counts;
  }
  const register = [];
  function compare(caseId, expected, delivered) {
    const left = count(expected);
    const right = count(delivered);
    register.push({ caseId, expected: expected.length, delivered: delivered.length });
    for (const id of new Set([...left.keys(), ...right.keys()])) {
      const wanted = left.get(id) ?? 0;
      const found = right.get(id) ?? 0;
      if (wanted === found) continue;
      const issue = !wanted ? 'Unexpected' : found > wanted ? 'Duplicate' : 'Missing';
      register.push({ caseId, id, issue, wanted, found });
    }
  }
  compare('REC-401', ['R-101', 'R-102', 'R-103'], ['R-101', ' r-101 ', 'R-103']);
  compare('REC-402', ['R-201', 'R-202'], ['R-201', 'R-209']);
  return { rows: register.length, register };
}

function review() {
  const queue = new Map(['REV-501', 'REV-502', 'REV-503'].map((id) => [id, 'Awaiting review']));
  const history = new Map();
  const next = new Map([['Accept', 'Accepted'], ['Return', 'More information']]);
  const decisions = [
    ['REV-501', 'Accept', 'All details supplied'],
    ['REV-502', 'Return', 'Add a storage location'],
    ['REV-503', 'Resolve', 'Unsupported decision'],
  ];
  const outcomes = [...decisions, decisions[0]].map(([id, action, reason]) => {
    const key = id + '-01';
    if (history.has(key)) return 'Repeat ignored';
    if (queue.get(id) !== 'Awaiting review' || !next.has(action)) return 'Invalid transition';
    queue.set(id, next.get(action));
    history.set(key, { action, reason });
    return 'Apply decision';
  });
  return { outcomes, queue: Object.fromEntries(queue), history: Object.fromEntries(history) };
}

function recovery() {
  const register = new Map();
  function write(id, column) {
    if (register.has(id)) return 'Duplicate suppressed';
    if (column !== 'RequestKey') return 'Invalid column';
    register.set(id, 'Open');
    return 'Saved';
  }
  write('GUARD-601', 'RequestKey');
  const repeat = write('GUARD-601', 'RequestKey');
  const fault = write('GUARD-602', 'WrongColumn');
  const rowsBeforeRetry = Number(register.has('GUARD-602'));
  const retry = rowsBeforeRetry === 0 ? write('GUARD-602', 'RequestKey') : 'Skipped';
  return { repeat, fault, rowsBeforeRetry, retry, register: Object.fromEntries(register) };
}

const day = '2026-12-10';
const tasks = [
  { id: 'TASK-701', status: 'Open', due: '2026-12-09' },
  { id: 'TASK-702', status: 'Closed', due: '2026-12-08' },
  { id: 'TASK-703', status: 'Open', due: day },
];

function overdue() {
  const flagged = new Set();
  function check() {
    const before = flagged.size;
    for (const { id, status, due } of tasks) {
      if (status === 'Open' && due < day && !flagged.has(id)) flagged.add(id);
    }
    return flagged.size - before;
  }
  return { day, changes: [check(), check()], flagged: [...flagged] };
}

function operations() {
  const library = new Map();
  const file = 'Operations-' + day + '.txt';
  function archive() {
    if (library.has(file)) return 'Keep existing report';
    const unresolved = tasks.filter((task) => task.status === 'Open').map((task) => task.id);
    const closed = tasks.filter((task) => task.status === 'Closed').length;
    const report = ['Operations summary ' + day, 'Total: ' + tasks.length, 'Open: ' + unresolved.length,
      'Closed: ' + closed, 'Unresolved: ' + unresolved.join(', ')];
    library.set(file, report.join('\n'));
    return 'Create report';
  }
  const decisions = [archive(), archive()];
  return { file, decisions, files: library.size, lines: library.get(file).split('\n') };
}

const output = {
  'form-intake': formIntake(),
  'attachment-intake': attachments(),
  'document-routing': documents(),
  reconciliation: reconcile(),
  'review-queue': review(),
  'duplicate-recovery': recovery(),
  'overdue-tasks': overdue(),
  'operations-summary': operations(),
};

process.stdout.write(JSON.stringify(output, null, 2) + '\n');

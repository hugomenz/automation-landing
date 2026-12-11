export const deliveryTicket = {
  id: 'D-17',
  text: 'Es sind fünf von acht Kartons angekommen. Können Sie den Lieferschein prüfen?',
};

export const fieldMemo = 'Am Tor drei fehlt das Etikett. Das Serviceteam soll ein neues Etikett anbringen.';

export const procedures = [
  { file: 'service-handbook.md', section: '4.2', quote: 'Bei einem beschädigten Paket zuerst ein Foto für die Prüfung anfordern.' },
  { file: 'service-handbook.md', section: '5.1', quote: 'Für eine Adressänderung vor dem Versand die neue Adresse schriftlich bestätigen lassen.' },
];

export const order = { id: 'SO-18', packed: 5, ordered: 8, state: 'partial' };

export const batchTickets = [
  { id: 'D-17', text: deliveryTicket.text },
  { id: 'B-05', text: 'Die Gutschrift fehlt auf der Rechnung.' },
  { id: 'T-09', text: 'Am Terminal erscheint wieder E52.' },
];

export function completion(payload) {
  return { choices: [{ message: { content: JSON.stringify(payload) } }] };
}

export const triageResult = { ticketId: 'D-17', route: 'delivery', nextStep: 'Lieferschein prüfen.' };

export const orderCall = {
  choices: [{
    message: {
      tool_calls: [{
        type: 'function',
        function: { name: 'lookup_demo_order', arguments: JSON.stringify({ orderId: 'SO-18' }) },
      }],
    },
  }],
};

export const batchRows = [
  { custom_id: 'D-17', response: { status_code: 200, body: completion(triageResult) } },
  { custom_id: 'T-09', response: { status_code: 503 } },
];

export const sampleReplies = {
  'ticket-triage': [['/v1/chat/completions', completion(triageResult)]],
  'delivery-note-ocr': [['/v1/ocr', { pages: [{ index: 0, markdown: '## Musterlieferschein\nLieferschein: LS-017\nKartons: 5' }] }]],
  'field-audio': [['/v1/audio/transcriptions', { text: fieldMemo }]],
  'knowledge-search': [['/v1/embeddings', { data: [
    { index: 0, embedding: [1, 0] },
    { index: 1, embedding: [0, 1] },
    { index: 2, embedding: [1, 0] },
  ] }]],
  'order-tool': [['/v1/chat/completions', orderCall]],
  'support-agent': [
    ['/v1/chat/completions', completion(triageResult)],
    ['/v1/chat/completions', orderCall],
    ['/v1/chat/completions', completion({ draft: 'Zum Auftrag SO-18 sind 5 von 8 Kartons gepackt. Bitte prüfen Sie den Lieferschein.' })],
  ],
};

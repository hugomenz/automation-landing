import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByKey } from './page.registry';

describe('Telegram photos and the separate journal test', () => {
  it.each(['de', 'en'] as const)('features the authentic chat and preserves the archived results (%s)', lang => {
    const page = getPageByKey(`workflow-receipt-journal-${lang}`);
    const flow = page.workflowOverview;
    if (!flow || !('image' in flow) || !flow.parts) throw new Error('Missing Telegram evidence');
    const chat = flow.parts[flow.featuredPart! - 1];
    expect(chat.src).toBe('/workflow-evidence/captures/telegram-photos.jpg');
    expect([chat.width, chat.height]).toEqual([656, 979]);
    expect(chat.alt).toMatch(/Telegram.*23:46.*23:48/);
    expect(flow.caption).toMatch(/7\.? De[cz]ember 2026/);
    const bytes = readFileSync(new URL(`../../../public${chat.src}`, import.meta.url));
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      'd48f5aa1fca24b8e528eb1f53c931af99b814b750fc191e69946bc3827893e06',
    );
    const result = page.sections.find(section => section.id === 'result')!;
    expect(result.intro).toMatch(/Separat.*[Jj]ournal/);
    expect(result.items?.[0].title).toContain('50 · 23:46:17');
    expect(result.items?.[0].body).toContain('DEMO-AV-105');
    expect(result.items?.[1].title).toContain('51 · 23:48:16');
    expect(result.items?.[1].body).toContain('LS-DEMO-27');
    expect(result.captures?.map(image => image.src.split('/').pop())).toEqual([
      'journal-invoice.webp', 'journal-delivery.webp', 'telegram-run51.webp',
      'journal-recovery.webp', 'journal-ack.webp',
    ]);
  });
});

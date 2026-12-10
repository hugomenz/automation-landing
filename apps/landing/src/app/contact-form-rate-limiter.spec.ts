import '@angular/compiler';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactFormRateLimiterService } from './contact-form-rate-limiter.service';

afterEach(() => vi.unstubAllGlobals());

describe('contact submission bookkeeping', () => {
  it('does not turn an accepted submission into an error when storage is denied', () => {
    const deny = () => { throw new Error('Storage access denied'); };
    vi.stubGlobal('sessionStorage', { getItem: deny, setItem: deny });

    const limiter = new ContactFormRateLimiterService();
    expect(limiter.canSubmit().allowed).toBe(true);
    expect(() => limiter.recordSubmission()).not.toThrow();
    limiter.recordSubmission();
    expect(limiter.canSubmit().allowed).toBe(false);
  });

  it('ignores corrupt stored data without breaking submission', () => {
    vi.stubGlobal('sessionStorage', {
      getItem: (key: string) => key.includes('timestamps') ? '{"bad":true}' : 'NaN',
      setItem: vi.fn(),
    });

    const limiter = new ContactFormRateLimiterService();
    expect(limiter.canSubmit().allowed).toBe(true);
    limiter.recordSubmission();
    limiter.recordSubmission();
    expect(limiter.canSubmit().allowed).toBe(false);
  });

  it('persists normal bookkeeping across service instances', () => {
    const state = new Map<string, string>();
    vi.stubGlobal('sessionStorage', {
      getItem: (key: string) => state.get(key) ?? null,
      setItem: (key: string, value: string) => state.set(key, value),
    });

    const first = new ContactFormRateLimiterService();
    first.recordSubmission();
    first.recordSubmission();
    expect(new ContactFormRateLimiterService().canSubmit().allowed).toBe(false);
  });
});

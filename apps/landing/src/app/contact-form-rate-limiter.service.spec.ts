import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactFormRateLimiterService } from './contact-form-rate-limiter.service';

describe('contact form rate limiting', () => {
  const interval = 60_000;

  beforeEach(() => {
    const data = new Map<string, string>();
    vi.useFakeTimers();
    vi.stubGlobal('sessionStorage', {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('keeps the minute and session limits across page loads', () => {
    const firstPage = new ContactFormRateLimiterService();
    firstPage.recordSubmission();
    vi.advanceTimersByTime(1);
    firstPage.recordSubmission();

    const nextPage = new ContactFormRateLimiterService();
    expect(nextPage.canSubmit()).toEqual({ allowed: false, reason: 'minute' });
    vi.advanceTimersByTime(interval);
    expect(nextPage.canSubmit()).toEqual({ allowed: false, reason: 'session' });
  });

  it('keeps a successful submission successful when storage is blocked', () => {
    vi.stubGlobal('sessionStorage', {
      getItem() { throw new Error('Storage blocked'); },
      setItem() { throw new Error('Storage blocked'); },
    });
    const rateLimiter = new ContactFormRateLimiterService();
    expect(() => rateLimiter.recordSubmission()).not.toThrow();
    expect(rateLimiter.canSubmit()).toEqual({ allowed: true });

    vi.advanceTimersByTime(1);
    rateLimiter.recordSubmission();
    expect(rateLimiter.canSubmit()).toEqual({ allowed: false, reason: 'minute' });
  });
});

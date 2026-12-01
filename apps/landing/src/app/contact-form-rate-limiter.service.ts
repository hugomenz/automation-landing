import { Injectable } from '@angular/core';

export type RateLimitReason = 'minute' | 'session';

@Injectable({ providedIn: 'root' })
export class ContactFormRateLimiterService {
  private readonly rateLimitKey = 'contact_form_timestamps';
  private readonly sessionLimitKey = 'contact_form_session_count';
  private readonly rateWindowMs = 60_000;
  private readonly maxPerMinute = 2;
  private readonly maxPerSession = 2;
  private timestamps: number[] = [];
  private sessionCount = 0;

  canSubmit(): { allowed: true } | { allowed: false; reason: RateLimitReason } {
    if (this.recentTimestamps().length >= this.maxPerMinute) {
      return { allowed: false, reason: 'minute' };
    }

    if (this.getSessionCount() >= this.maxPerSession) {
      return { allowed: false, reason: 'session' };
    }

    return { allowed: true };
  }

  recordSubmission(): void {
    this.timestamps = [...this.recentTimestamps(), Date.now()];
    this.sessionCount = this.getSessionCount() + 1;
    try {
      sessionStorage.setItem(this.rateLimitKey, JSON.stringify(this.timestamps));
      sessionStorage.setItem(this.sessionLimitKey, String(this.sessionCount));
    } catch {
      // Keep the per-page limit when browser storage is unavailable.
    }
  }

  private recentTimestamps(): number[] {
    let stored: unknown;
    try {
      stored = JSON.parse(sessionStorage.getItem(this.rateLimitKey) ?? '[]');
    } catch {
      stored = [];
    }

    const now = Date.now();
    const timestamps = new Set([...(Array.isArray(stored) ? stored : []), ...this.timestamps]);
    return [...timestamps].filter(
      (timestamp): timestamp is number =>
        typeof timestamp === 'number' && timestamp <= now && now - timestamp < this.rateWindowMs,
    );
  }

  private getSessionCount(): number {
    try {
      const count = Number.parseInt(sessionStorage.getItem(this.sessionLimitKey) ?? '0', 10);
      return Number.isFinite(count) ? Math.max(count, this.sessionCount) : this.sessionCount;
    } catch {
      return this.sessionCount;
    }
  }
}

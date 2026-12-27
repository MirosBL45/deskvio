import { describe, expect, it } from 'vitest';
import { formatDate, formatNumber, formatRelativeTime } from './format';

const now = new Date('2026-12-27T12:00:00Z');

function minutesFromNow(minutes: number): Date {
  return new Date(now.getTime() + minutes * 60_000);
}

describe('formatDate', () => {
  it('uses the language, with Latin script for Serbian', () => {
    const options = { dateStyle: 'long', timeZone: 'UTC' } as const;
    expect(formatDate(now, 'en', options)).toBe('December 27, 2026');
    expect(formatDate(now, 'sr', options)).toBe('27. decembar 2026.');
  });
});

describe('formatNumber', () => {
  it('uses the separators of the language', () => {
    expect(formatNumber(1234.5, 'en')).toBe('1,234.5');
    expect(formatNumber(1234.5, 'sr')).toBe('1.234,5');
  });
});

describe('formatRelativeTime', () => {
  it('picks the largest whole unit', () => {
    expect(formatRelativeTime(minutesFromNow(-5), 'en', now)).toBe('5m ago');
    expect(formatRelativeTime(minutesFromNow(-119), 'en', now)).toBe('1h ago');
    expect(formatRelativeTime(minutesFromNow(3 * 24 * 60), 'en', now)).toBe('in 3d');
  });

  it('reads as now under a minute', () => {
    expect(formatRelativeTime(minutesFromNow(-0.5), 'en', now)).toBe('now');
    expect(formatRelativeTime(minutesFromNow(-0.5), 'sr', now)).toBe('sada');
  });

  it('is in Latin script for Serbian', () => {
    expect(formatRelativeTime(minutesFromNow(-5), 'sr', now)).toMatch(/^pre 5 min/);
  });
});

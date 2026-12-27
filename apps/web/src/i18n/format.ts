import { INTL_LOCALES, type LanguageType } from '@/i18n/languages';

const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

const RELATIVE_UNITS = [
  { unit: 'year', ms: 365 * DAY_MS },
  { unit: 'month', ms: 30 * DAY_MS },
  { unit: 'day', ms: DAY_MS },
  { unit: 'hour', ms: HOUR_MS },
  { unit: 'minute', ms: MINUTE_MS },
] as const;

export function formatDate(
  date: Date,
  language: LanguageType,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
): string {
  return new Intl.DateTimeFormat(INTL_LOCALES[language], options).format(date);
}

export function formatNumber(
  value: number,
  language: LanguageType,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(INTL_LOCALES[language], options).format(value);
}

export function formatRelativeTime(
  date: Date,
  language: LanguageType,
  now: Date = new Date(),
): string {
  const formatter = new Intl.RelativeTimeFormat(INTL_LOCALES[language], {
    numeric: 'auto',
    style: 'narrow',
  });
  const diffMs = date.getTime() - now.getTime();
  const match = RELATIVE_UNITS.find(({ ms }) => Math.abs(diffMs) >= ms);
  // Under a minute reads as "now"
  return match
    ? formatter.format(Math.trunc(diffMs / match.ms), match.unit)
    : formatter.format(0, 'second');
}

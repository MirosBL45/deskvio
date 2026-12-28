export const LANGUAGES = ['en', 'sr'] as const;

export type LanguageType = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: LanguageType = 'en';

// Serbian is Latin script only; a plain `sr` would give Cyrillic dates
export const INTL_LOCALES: Record<LanguageType, string> = {
  en: 'en-US',
  sr: 'sr-Latn-RS',
};

export function toLanguage(value: string | undefined): LanguageType {
  return LANGUAGES.find((language) => language === value) ?? DEFAULT_LANGUAGE;
}

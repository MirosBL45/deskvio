import { useTranslation } from 'react-i18next';
import { toLanguage, type LanguageType } from '@/i18n/languages';

export interface IUseLanguage {
  language: LanguageType;
  setLanguage: (language: LanguageType) => void;
}

export function useLanguage(): IUseLanguage {
  const { i18n } = useTranslation();
  return {
    language: toLanguage(i18n.resolvedLanguage),
    setLanguage: (language) => void i18n.changeLanguage(language),
  };
}

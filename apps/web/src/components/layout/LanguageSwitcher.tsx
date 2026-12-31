import { useTranslation } from 'react-i18next';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { LANGUAGES } from '@/i18n/languages';
import { useLanguage } from '@/i18n/use-language';

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();

  return (
    <SegmentedControl
      label={t('language.label')}
      options={LANGUAGES.map((option) => ({
        value: option,
        label: option.toUpperCase(),
        ariaLabel: t(`language.${option}`),
        lang: option,
      }))}
      value={language}
      onValueChange={setLanguage}
    />
  );
}

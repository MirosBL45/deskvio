import { useTranslation } from 'react-i18next';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { LANGUAGES } from '@/i18n/languages';
import { useLanguage } from '@/i18n/use-language';

interface ILanguageSwitcherProps {
  /** `short` shows EN/SR, `full` shows the names of the languages */
  labels?: 'short' | 'full';
}

export function LanguageSwitcher({ labels = 'short' }: ILanguageSwitcherProps) {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();

  return (
    <SegmentedControl
      label={t('language.label')}
      options={LANGUAGES.map((option) => ({
        value: option,
        label: labels === 'short' ? option.toUpperCase() : t(`language.${option}`),
        ariaLabel: t(`language.${option}`),
        lang: option,
      }))}
      value={language}
      onValueChange={setLanguage}
    />
  );
}

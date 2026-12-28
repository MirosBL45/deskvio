import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '@/i18n/languages';
import { useLanguage } from '@/i18n/use-language';
import { cn } from '@/lib/utils';

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className="flex gap-0.5 rounded-md bg-surface-sunken p-0.5"
    >
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-label={t(`language.${option}`)}
          aria-pressed={option === language}
          onClick={() => setLanguage(option)}
          className={cn(
            'min-h-11 min-w-11 cursor-pointer rounded-sm px-3 text-small font-medium text-subtle uppercase md:min-h-7',
            option === language && 'bg-surface text-foreground',
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

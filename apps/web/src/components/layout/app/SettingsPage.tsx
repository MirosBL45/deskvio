import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { MobileBackLink, MobileTopBar } from '@/components/layout/shell/MobileTopBar';

interface ISettingsPageProps {
  title: string;
  children?: ReactNode;
}

/** One settings page, inside `SettingsLayout` */
export function SettingsPage({ title, children }: ISettingsPageProps) {
  const { t } = useTranslation('settings');

  return (
    <div className="max-w-240 min-w-0">
      <MobileTopBar
        title={title}
        start={<MobileBackLink label={t('back')} link={{ to: '/app/settings' }} />}
      />
      <div className="px-4 pt-3 pb-6 md:p-0">
        <h2 className="hidden text-heading-sm md:block">{title}</h2>
        {children}
      </div>
    </div>
  );
}

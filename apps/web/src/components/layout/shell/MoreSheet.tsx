import { Link, type LinkProps } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { MORE_ROW_CLASSES } from '@/components/layout/shell/more-row-classes';
import { TAB_CLASSES } from '@/components/layout/shell/tab-classes';
import { LogOutIcon, MenuIcon } from '@/components/ui/icons';
import { Sheet, SheetBody, SheetClose, SheetContent, SheetTrigger } from '@/components/ui/Sheet';

interface IMoreSheetProps {
  /** The current page is one of those behind "More" */
  isActive?: boolean;
  /** Link to the account page, above "Log out" */
  account?: ReactNode;
  children: ReactNode;
}

/** Last tab on mobile: holds what the sidebar and the top bar show on desktop */
export function MoreSheet({ isActive = false, account, children }: IMoreSheetProps) {
  const { t } = useTranslation();

  return (
    <Sheet>
      <SheetTrigger aria-current={isActive ? 'true' : undefined} className={TAB_CLASSES}>
        <MenuIcon className="size-5" />
        <span className="max-w-full truncate">{t('shell.more')}</span>
      </SheetTrigger>
      <SheetContent title={t('shell.more')}>
        <SheetBody className="gap-0 divide-y px-2 py-0">
          {children}
          <MoreSection>
            <div className="flex min-h-12 items-center justify-between gap-3 px-2">
              <span>{t('language.label')}</span>
              <LanguageSwitcher />
            </div>
          </MoreSection>
          <MoreSection>
            {account}
            <MoreLink icon={<LogOutIcon className="size-5" />} link={{ to: '/login' }}>
              {t('shell.logOut')}
            </MoreLink>
          </MoreSection>
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}

interface IMoreSectionProps {
  title?: string;
  children: ReactNode;
}

export function MoreSection({ title, children }: IMoreSectionProps) {
  return (
    <section aria-label={title} className="flex flex-col py-2 text-body">
      {title && <h3 className="px-2 pt-1 pb-1.5 text-label text-muted">{title}</h3>}
      {children}
    </section>
  );
}

interface IMoreLinkProps {
  icon: ReactNode;
  link: LinkProps;
  isActive?: boolean;
  children: ReactNode;
}

export function MoreLink({ icon, link, isActive = false, children }: IMoreLinkProps) {
  return (
    <SheetClose asChild>
      <Link
        {...link}
        activeOptions={{ exact: true }}
        aria-current={isActive ? 'page' : undefined}
        className={MORE_ROW_CLASSES}
      >
        {icon}
        {children}
      </Link>
    </SheetClose>
  );
}

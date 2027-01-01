import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { LANDING_SECTIONS, SECTION_ACTIVE_OPTIONS } from '@/components/layout/public/public-links';
import { Button } from '@/components/ui/Button';
import { CloseIcon, MenuIcon } from '@/components/ui/icons';
import { Logo } from '@/components/ui/Logo';

const MENU_ID = 'public-menu';

export function PublicHeader() {
  const { t } = useTranslation(['landing', 'common']);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 w-full max-w-316 items-center justify-between gap-4 px-4 md:px-8">
        <div className="flex items-center gap-4 lg:gap-7">
          <Link to="/" aria-label={t('home')} className="rounded-md py-2.5">
            <Logo size="lg" />
          </Link>
          <nav aria-label={t('common:shell.mainNavigation')} className="hidden md:flex lg:gap-1">
            {LANDING_SECTIONS.map(({ id, link }) => (
              <Button key={id} asChild variant="ghost" className="px-2 lg:px-2.5">
                <Link {...link} activeOptions={SECTION_ACTIVE_OPTIONS}>
                  {t(`nav.${id}`)}
                </Link>
              </Button>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />
          <Button asChild variant="ghost">
            <Link to="/login">{t('nav.logIn')}</Link>
          </Button>
          <Button asChild variant="primary">
            <Link to="/login">{t('nav.tryDemo')}</Link>
          </Button>
        </div>
        {/* No tooltip: it would make the landing page load Radix for one button */}
        <Button
          variant="ghost"
          size="icon"
          aria-label={t(isMenuOpen ? 'menu.close' : 'menu.open')}
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          className="-mr-2 md:hidden"
        >
          {isMenuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </Button>
      </div>
      <div id={MENU_ID} hidden={!isMenuOpen} className="border-t md:hidden">
        <PublicMenu onNavigate={() => setIsMenuOpen(false)} />
      </div>
    </header>
  );
}

const MENU_ROW_CLASSES =
  'flex min-h-12 items-center rounded-md text-body-lg font-medium hover:text-primary-text';

function PublicMenu({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useTranslation(['landing', 'common']);

  return (
    <div className="flex flex-col gap-3 px-4 pt-2 pb-5">
      <nav aria-label={t('common:shell.mainNavigation')} className="flex flex-col">
        {LANDING_SECTIONS.map(({ id, link }) => (
          <Link
            key={id}
            {...link}
            activeOptions={SECTION_ACTIVE_OPTIONS}
            onClick={onNavigate}
            className={MENU_ROW_CLASSES}
          >
            {t(`nav.${id}`)}
          </Link>
        ))}
        <Link to="/login" onClick={onNavigate} className={MENU_ROW_CLASSES}>
          {t('nav.logIn')}
        </Link>
      </nav>
      <Button asChild variant="primary" size="lg" className="w-full">
        <Link to="/login" onClick={onNavigate}>
          {t('nav.tryDemo')}
        </Link>
      </Button>
      <div className="flex items-center justify-between gap-3">
        <span className="text-muted">{t('common:language.label')}</span>
        <LanguageSwitcher />
      </div>
    </div>
  );
}

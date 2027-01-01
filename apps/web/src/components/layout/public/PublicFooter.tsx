import { Link, type LinkProps } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { Logo } from '@/components/ui/Logo';
import { TASKMINT } from '@/features/session/placeholder-session';

const AUTHOR_URL = 'https://miroslavjovic.com/';

export function PublicFooter() {
  const { t } = useTranslation(['landing', 'common']);

  return (
    <footer className="mx-auto flex w-full max-w-316 flex-col gap-10 px-4 pt-14 pb-10 text-control md:px-8">
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
        <div className="flex max-w-80 flex-col gap-3">
          <Logo />
          <p className="text-muted">{t('footer.tagline')}</p>
        </div>
        <div className="flex flex-wrap gap-x-16 gap-y-8">
          <FooterNav title={t('footer.product')}>
            <FooterLink link={{ to: '/', hash: 'features' }}>{t('nav.features')}</FooterLink>
            <FooterLink link={{ to: '/', hash: 'pricing' }}>{t('nav.pricing')}</FooterLink>
            <FooterLink link={{ to: '/', hash: 'demo' }}>{t('nav.liveDemo')}</FooterLink>
          </FooterNav>
          <FooterNav title={t('footer.getStarted')}>
            <FooterLink link={{ to: '/login' }}>{t('nav.logIn')}</FooterLink>
            <FooterLink link={{ to: '/register' }}>{t('nav.createOrganization')}</FooterLink>
            <FooterLink link={{ to: '/portal/$slug', params: { slug: TASKMINT.slug } }}>
              {t('nav.examplePortal')}
            </FooterLink>
          </FooterNav>
          <div className="flex flex-col items-start gap-2.5">
            <h2 className="font-semibold">{t('common:language.label')}</h2>
            <LanguageSwitcher labels="full" />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-3 border-t pt-6 text-small text-muted">
        <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
        <span>
          <Trans
            t={t}
            i18nKey="footer.portfolio"
            components={{
              author: (
                <a
                  href={AUTHOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary-text hover:underline"
                />
              ),
            }}
          />
        </span>
      </div>
    </footer>
  );
}

function FooterNav({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title} className="flex flex-col md:gap-2.5">
      <h2 className="font-semibold">{title}</h2>
      {children}
    </nav>
  );
}

function FooterLink({ link, children }: { link: LinkProps; children: ReactNode }) {
  return (
    <Link
      {...link}
      activeOptions={{ exact: true, includeHash: true }}
      className="inline-flex min-h-11 items-center rounded-xs hover:text-primary-text hover:underline md:min-h-0"
    >
      {children}
    </Link>
  );
}

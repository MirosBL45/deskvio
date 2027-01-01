import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import type { INavLink } from '@/components/layout/navigation/nav-types';
import { OrgTile } from '@/components/layout/OrgTile';
import { PortalContainer, type PortalWidthType } from '@/components/layout/portal/PortalContainer';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { BookIcon, PlusIcon, SearchIcon } from '@/components/ui/icons';
import type { IOrganization } from '@/features/session/placeholder-session';

interface IPortalHeaderProps {
  organization: IOrganization;
  width?: PortalWidthType;
  /** Everything after the organization's name */
  children: ReactNode;
}

export function PortalHeader({ organization, width, children }: IPortalHeaderProps) {
  const { t } = useTranslation('portal');

  return (
    <header className="border-b bg-surface">
      <PortalContainer width={width} className="flex h-16 items-center gap-1 md:gap-4">
        <Link
          to="/portal/$slug"
          params={{ slug: organization.slug }}
          activeOptions={{ exact: true }}
          aria-label={t('brand.home', { organization: organization.name })}
          className="inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-md"
        >
          <OrgTile organization={organization} size={32} />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-subsection leading-4.5">{organization.name}</span>
            <span className="text-label font-normal text-muted">{t('brand.support')}</span>
          </span>
        </Link>
        {children}
      </PortalContainer>
    </header>
  );
}

/** Only the knowledge base is open to everyone */
export function GuestHeaderContent({ slug }: { slug: string }) {
  const { t } = useTranslation('portal');

  return (
    <div className="ml-auto flex shrink-0 items-center gap-2">
      <Button asChild variant="ghost" className="max-md:w-11 max-md:px-0">
        <Link to="/portal/$slug/kb" params={{ slug }} aria-label={t('nav.knowledgeBase')}>
          <BookIcon className="size-4.5 md:hidden" />
          <span className="max-md:hidden">{t('nav.knowledgeBase')}</span>
        </Link>
      </Button>
      <LanguageSwitcher />
    </div>
  );
}

interface ICustomerHeaderContentProps {
  slug: string;
  links: readonly INavLink[];
  customerName: string;
}

/** On mobile the navigation is in the tab bar, so the header keeps only the two shortcuts */
export function CustomerHeaderContent({ slug, links, customerName }: ICustomerHeaderContentProps) {
  const { t } = useTranslation('portal');

  return (
    <>
      <nav aria-label={t('nav.label')} className="hidden gap-1 md:flex lg:ml-3">
        {links.map((link) => (
          <Link
            key={link.id}
            {...link.link}
            activeOptions={{ exact: true }}
            aria-current={link.isActive ? 'page' : undefined}
            className="inline-flex h-10 items-center rounded-md px-3 text-subsection font-medium whitespace-nowrap hover:bg-surface-sunken aria-[current=page]:bg-surface-sunken"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto hidden shrink-0 items-center gap-4 md:flex">
        <LanguageSwitcher />
        {/* Between md and lg there is no room for the text, in either language */}
        <Button
          asChild
          variant="primary"
          className="relative text-subsection font-medium md:h-10 md:px-3 lg:px-4"
        >
          <Link to="/portal/$slug/requests/new" params={{ slug }}>
            <PlusIcon />
            <span className="max-lg:sr-only">{t('actions.submitRequest')}</span>
          </Link>
        </Button>
        <Link
          to="/portal/$slug/account"
          params={{ slug }}
          aria-label={t('actions.account', { name: customerName })}
          className="inline-flex size-9 items-center justify-center rounded-full"
        >
          <Avatar name={customerName} />
        </Link>
      </div>
      <div className="ml-auto flex shrink-0 md:hidden">
        <Button asChild variant="ghost" size="icon">
          <Link
            to="/portal/$slug/kb"
            params={{ slug }}
            activeOptions={{ exact: true }}
            aria-label={t('actions.searchArticles')}
          >
            <SearchIcon className="size-5" />
          </Link>
        </Button>
        <Button asChild variant="ghost" size="icon">
          <Link
            to="/portal/$slug/requests/new"
            params={{ slug }}
            aria-label={t('actions.submitRequest')}
          >
            <PlusIcon className="size-5" />
          </Link>
        </Button>
      </div>
    </>
  );
}

import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { INavLink } from '@/components/layout/navigation/nav-types';
import { Logo } from '@/components/ui/Logo';

interface ISidebarProps {
  label: string;
  /** Box under the logo: the organization switcher or the platform label */
  header: ReactNode;
  links: readonly INavLink[];
  footer: ReactNode;
}

export function Sidebar({ label, header, links, footer }: ISidebarProps) {
  const { t } = useTranslation();

  return (
    <aside
      aria-label={label}
      className="hidden w-58 shrink-0 flex-col overflow-y-auto bg-sidebar px-3 pb-3 text-control text-sidebar-text md:flex"
    >
      <Link to="/" className="flex h-14 shrink-0 items-center self-start rounded-md px-2">
        <Logo on="dark" size="sm" />
      </Link>
      {header}
      <nav aria-label={t('shell.mainNavigation')} className="mt-3.5 mb-4">
        <ul className="flex flex-col gap-0.5">
          {links.map((link) => (
            <li key={link.id}>
              <SidebarLink {...link} />
            </li>
          ))}
        </ul>
      </nav>
      {footer}
    </aside>
  );
}

function SidebarLink({ label, icon: Icon, link, count, isActive }: INavLink) {
  return (
    <Link
      {...link}
      activeOptions={{ exact: true }}
      aria-current={isActive ? 'page' : undefined}
      className="group flex h-8.5 items-center gap-2.5 rounded-md px-2.5 font-medium hover:bg-sidebar-hover hover:text-surface aria-[current=page]:bg-sidebar-active aria-[current=page]:text-white"
    >
      <Icon />
      <span className="truncate">{label}</span>
      {count !== undefined && (
        <span className="ml-auto text-label font-normal text-sidebar-muted tabular-nums group-aria-[current=page]:rounded-sm group-aria-[current=page]:bg-primary group-aria-[current=page]:px-1.5 group-aria-[current=page]:leading-4.5 group-aria-[current=page]:text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

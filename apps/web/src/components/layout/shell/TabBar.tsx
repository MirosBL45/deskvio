import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import type { INavLink } from '@/components/layout/navigation/nav-types';
import { TAB_CLASSES } from '@/components/layout/shell/tab-classes';
import { cn } from '@/lib/utils';

interface ITabBarProps {
  label: string;
  links: readonly INavLink[];
  /** Last tab, e.g. the "More" sheet */
  more?: ReactNode;
  className?: string;
}

export function TabBar({ label, links, more, className }: ITabBarProps) {
  return (
    <nav
      aria-label={label}
      className={cn('flex h-16 shrink-0 border-t bg-surface px-1 md:hidden', className)}
    >
      {links.map(({ id, label: linkLabel, icon: Icon, link, isActive }) => (
        <Link
          key={id}
          {...link}
          activeOptions={{ exact: true }}
          aria-current={isActive ? 'page' : undefined}
          className={TAB_CLASSES}
        >
          <Icon className="size-5" />
          <span className="max-w-full truncate">{linkLabel}</span>
        </Link>
      ))}
      {more}
    </nav>
  );
}
